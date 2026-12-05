import { computeDashboardStats, syncAllJobs } from "@/lib/jobs-sync";
import { getAllManagedCompanies } from "@/lib/job-sources/ats/career-crawler";
import {
  matchesCityFilter,
  matchesStateFilter,
} from "@/lib/job-sources/search/location-matcher";
import {
  parseSearchQuery,
  scoreGujaratFirstRelevance,
} from "@/lib/job-sources/search/query-engine";

export interface MissingSourceDiagnostic {
  company: string;
  city: string;
  careersUrl: string;
  failureStage:
    | "FETCH (Blocked / Access Restricted)"
    | "FETCH (Network / Timeout)"
    | "PARSE (JS-Rendered / No Static Listings)"
    | "DISCOVERY (Unchecked)"
    | "OK";
  reason: string;
  activeJobs: number;
}

export async function runDiscoveryAudit(params: {
  query?: string;
  state?: string;
  city?: string;
}) {
  const { jobs, lastSyncedAt, sources } = await syncAllJobs(false);
  const companies = getAllManagedCompanies();
  const stats = computeDashboardStats(jobs);

  const stateTarget = params.state?.trim() || "";
  const cityTarget = params.city?.trim() || "";
  const queryTarget = params.query?.trim() || "";

  // A. Matching companies in registry
  const matchingCompanies = companies.filter((c) => {
    const locHay = `${c.headquarters} ${c.indiaHubs.join(" ")}`.toLowerCase();
    if (cityTarget && !locHay.includes(cityTarget.toLowerCase())) return false;
    if (
      stateTarget &&
      !locHay.includes(stateTarget.toLowerCase()) &&
      !(stateTarget.toLowerCase() === "gujarat" && c.isGujaratBased)
    ) {
      return false;
    }
    return true;
  });

  // B. Stored jobs in location
  const locationJobs = jobs.filter((j) => {
    if (j.status === "expired" || j.status === "removed") return false;
    if (stateTarget && !matchesStateFilter(j, stateTarget)) return false;
    if (cityTarget && !matchesCityFilter(j, cityTarget)) return false;
    return true;
  });

  // C. Search-indexed matches
  let searchMatchedJobs = locationJobs;
  if (queryTarget) {
    const parsed = parseSearchQuery(queryTarget);
    searchMatchedJobs = locationJobs.filter(
      (j) => scoreGujaratFirstRelevance(j, parsed) >= 0
    );
  }

  // D. Diagnostics for companies with 0 extracted active jobs
  const diagnostics: MissingSourceDiagnostic[] = matchingCompanies.map((c) => {
    const active = c.activeJobsCount ?? 0;
    if (c.careerCheckStatus === "blocked") {
      return {
        company: c.name,
        city: c.headquarters,
        careersUrl: c.careersUrl,
        failureStage: "FETCH (Blocked / Access Restricted)",
        reason: c.lastError || "HTTP 403 / robots.txt restricted",
        activeJobs: active,
      };
    }
    if (c.careerCheckStatus === "error") {
      return {
        company: c.name,
        city: c.headquarters,
        careersUrl: c.careersUrl,
        failureStage: "FETCH (Network / Timeout)",
        reason: c.lastError || "Request timeout or HTTP error",
        activeJobs: active,
      };
    }
    if (c.careerCheckStatus === "accessible" && active === 0) {
      return {
        company: c.name,
        city: c.headquarters,
        careersUrl: c.careersUrl,
        failureStage: "PARSE (JS-Rendered / No Static Listings)",
        reason:
          "Career page returned HTTP 200 but uses client-side JS/ATS widget or currently has 0 static listings",
        activeJobs: 0,
      };
    }
    if (c.careerCheckStatus === "unchecked") {
      return {
        company: c.name,
        city: c.headquarters,
        careersUrl: c.careersUrl,
        failureStage: "DISCOVERY (Unchecked)",
        reason: "Not yet crawled in this sync cycle",
        activeJobs: 0,
      };
    }
    return {
      company: c.name,
      city: c.headquarters,
      careersUrl: c.careersUrl,
      failureStage: "OK",
      reason: `${active} active verified jobs extracted`,
      activeJobs: active,
    };
  });

  const failedSources = diagnostics.filter((d) => d.failureStage !== "OK");

  return {
    lastSyncedAt,
    query: { query: queryTarget, state: stateTarget, city: cityTarget },
    funnel: {
      discoverableCompanyPages: matchingCompanies.length,
      verifiedActiveSources: diagnostics.filter((d) => d.failureStage === "OK")
        .length,
      storedActiveJobsInLocation: locationJobs.length,
      indexedSearchMatches: searchMatchedJobs.length,
      displayedResults: Math.min(searchMatchedJobs.length, 18),
    },
    pipelineHealth: {
      totalCompanies: stats.totalCompanies,
      indexedCareerPages: stats.indexedCareerPages,
      totalActiveJobs: stats.totalJobs,
      gujaratJobs: stats.gujaratJobs,
      suratJobs: stats.suratJobs,
      ahmedabadJobs: stats.ahmedabadJobs,
      crawlingFailures: diagnostics.filter((d) =>
        d.failureStage.startsWith("FETCH")
      ).length,
      parsingFailures: diagnostics.filter((d) =>
        d.failureStage.startsWith("PARSE")
      ).length,
      duplicateJobs: stats.duplicateJobs,
      expiredJobs: stats.expiredJobs,
      unverifiedJobs: jobs.filter((j) => !j.isVerified).length,
    },
    failedSources,
    verifiedSources: diagnostics.filter((d) => d.failureStage === "OK"),
    apiSourcesSummary: sources.map((s) => ({
      id: s.id,
      name: s.name,
      status: s.status,
      jobCount: s.jobCount,
    })),
  };
}
