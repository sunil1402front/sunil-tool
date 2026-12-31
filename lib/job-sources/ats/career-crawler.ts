import { COMPANY_DIRECTORY } from "@/lib/companies";
import { parseLocation } from "@/lib/locations";
import { stripHtml } from "@/lib/utils";
import {
  classifyRemoteScope,
  extractSkills,
  inferExperience,
  normalizeJobType,
} from "@/lib/adapters/helpers";
import { CompanyEntry, UnifiedJob } from "@/types/job";
import { normalizeUnifiedJob } from "../normalizers/job-normalizer";

export interface ManagedCompany extends CompanyEntry {
  careerCheckStatus?: "verified" | "accessible" | "blocked" | "error" | "unchecked";
  httpStatus?: number;
  lastError?: string;
  lastSuccessfulCrawl?: string;
  discoveredJobsCount?: number;
  activeJobsCount?: number;
  expiredJobsCount?: number;
}

const companyRegistry = new Map<string, ManagedCompany>(
  COMPANY_DIRECTORY.map((c) => [
    c.slug,
    {
      ...c,
      careerCheckStatus:
        c.atsType && c.atsType !== "none" ? "verified" : "unchecked",
      discoveredJobsCount: 0,
      activeJobsCount: 0,
      expiredJobsCount: 0,
    },
  ])
);

export function getAllManagedCompanies(): ManagedCompany[] {
  return Array.from(companyRegistry.values());
}

export function upsertManagedCompany(company: ManagedCompany): ManagedCompany {
  companyRegistry.set(company.slug, company);
  return company;
}

export function removeManagedCompany(slug: string): boolean {
  return companyRegistry.delete(slug);
}

interface JsonLdJobPosting {
  "@type"?: string | string[];
  title?: string;
  description?: string;
  datePosted?: string;
  validThrough?: string;
  employmentType?: string | string[];
  url?: string;
  jobLocation?:
    | {
        address?: {
          addressLocality?: string;
          addressRegion?: string;
          addressCountry?: string;
        };
      }
    | Array<{
        address?: {
          addressLocality?: string;
          addressRegion?: string;
          addressCountry?: string;
        };
      }>;
}

function resolveCompanyGeo(company: ManagedCompany, locRaw?: string) {
  const fallbackLoc = company.headquarters || "Gujarat, India";
  const hasExplicitLoc = Boolean(locRaw && locRaw.trim());
  const effectiveRaw = hasExplicitLoc ? locRaw!.trim() : fallbackLoc;
  const parsed = parseLocation(effectiveRaw);

  // Never force Gujarat if the job's explicit location is another Indian state or foreign country
  const isDifferentLocation =
    hasExplicitLoc &&
    ((parsed.state && parsed.state.toLowerCase() !== "gujarat") ||
      (parsed.country && parsed.country !== "India" && parsed.country !== "Worldwide"));

  const city =
    parsed.city ||
    (isDifferentLocation
      ? ""
      : company.indiaHubs?.[0] || fallbackLoc.split(",")[0]?.trim() || "");
  const state =
    parsed.state ||
    (isDifferentLocation ? "" : company.isGujaratBased ? "Gujarat" : "");
  const country = parsed.country || (company.isGujaratBased ? "India" : "India");
  return {
    location: effectiveRaw,
    city,
    state,
    country,
  };
}

function extractJsonLdJobPostings(
  html: string,
  company: ManagedCompany
): { jobs: UnifiedJob[]; expiredCount: number } {
  const jobs: UnifiedJob[] = [];
  let expiredCount = 0;
  const scripts = html.matchAll(
    /<script[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi
  );

  for (const match of scripts) {
    try {
      const parsed = JSON.parse(match[1].trim());
      const items: unknown[] = Array.isArray(parsed)
        ? parsed
        : parsed?.["@graph"]
        ? parsed["@graph"]
        : [parsed];

      for (const item of items) {
        const obj = item as JsonLdJobPosting;
        const typeVal = Array.isArray(obj?.["@type"])
          ? obj["@type"]
          : [obj?.["@type"]];
        if (!typeVal.includes("JobPosting") || !obj.title) continue;

        if (obj.validThrough) {
          const expTs = new Date(obj.validThrough).getTime();
          if (!Number.isNaN(expTs) && expTs < Date.now()) {
            expiredCount++;
            continue;
          }
        }

        const firstLoc = Array.isArray(obj.jobLocation)
          ? obj.jobLocation[0]
          : obj.jobLocation;
        const rawLocStr = [
          firstLoc?.address?.addressLocality,
          firstLoc?.address?.addressRegion,
          firstLoc?.address?.addressCountry,
        ]
          .filter(Boolean)
          .join(", ");

        const geo = resolveCompanyGeo(company, rawLocStr);
        const isRem = geo.location.toLowerCase().includes("remote");
        const { workMode, remoteScope } = classifyRemoteScope(
          geo.location,
          isRem
        );
        const cleanDesc = stripHtml(obj.description || "");
        const applyUrl = obj.url || company.careersUrl;

        jobs.push(
          normalizeUnifiedJob(
            {
              id: `career-${company.slug}-${Buffer.from(obj.title)
                .toString("base64url")
                .slice(0, 14)}`,
              title: obj.title.trim(),
              company: company.name,
              location: geo.location,
              country: geo.country,
              state: geo.state,
              city: geo.city,
              jobType: normalizeJobType(
                Array.isArray(obj.employmentType)
                  ? obj.employmentType[0]
                  : obj.employmentType
              ),
              workMode,
              remoteScope,
              experience: inferExperience(obj.title, cleanDesc),
              salaryMin: null,
              salaryMax: null,
              currency: "INR",
              description: cleanDesc,
              skills: extractSkills(
                `${obj.title} ${cleanDesc}`,
                company.techStack
              ),
              postedAt: obj.datePosted || new Date().toISOString(),
              source: `${company.name} Official Careers`,
              sourceUrl: company.careersUrl,
              applyUrl,
              isRemote: isRem,
              isVerified: true,
              isDirectCompany: true,
            },
            "DIRECT COMPANY CAREER"
          )
        );
      }
    } catch {
      // Ignore malformed JSON-LD blocks
    }
  }
  return { jobs, expiredCount };
}

const ROLE_HEADING_REGEX =
  /\b(developer|develoer|engineer|designer|architect|analyst|intern|specialist|consultant|tester|qa|devops|php|laravel)\b/i;
const MARKETING_NOISE_REGEX =
  /\b(build|scale|culture|environment|excellence|why join|about|ready to|hire |our team|current|openings|what we|how we|next big thing|new future)\b/i;

function extractHtmlJobListings(
  html: string,
  company: ManagedCompany
): UnifiedJob[] {
  const jobs: UnifiedJob[] = [];
  const seenTitles = new Set<string>();
  // Strip header, nav, footer, scripts, styles, and select dropdowns to prevent false positives
  const cleanedHtml = html
    .replace(/<(header|nav|footer|script|style|select|noscript)\b[^>]*>[\s\S]*?<\/\1>/gi, " ");
  const headingRegex = /<h([2-5])[^>]*>([\s\S]*?)<\/h\1>/gi;

  let match: RegExpExecArray | null;
  while ((match = headingRegex.exec(cleanedHtml)) !== null) {
    const rawHeading = stripHtml(match[2]);
    if (
      rawHeading.length < 6 ||
      rawHeading.length > 95 ||
      !ROLE_HEADING_REGEX.test(rawHeading) ||
      MARKETING_NOISE_REGEX.test(rawHeading)
    ) {
      continue;
    }

    const titleNorm = rawHeading.toLowerCase();
    if (seenTitles.has(titleNorm)) continue;
    seenTitles.add(titleNorm);

    // Extract nearby context after the heading for skills & experience
    const afterStart = match.index + match[0].length;
    const contextSnippet = stripHtml(cleanedHtml.slice(afterStart, afterStart + 900)).slice(
      0,
      450
    );

    const geo = resolveCompanyGeo(company);
    const isRem = contextSnippet.toLowerCase().includes("remote");
    const { workMode, remoteScope } = classifyRemoteScope(geo.location, isRem);

    jobs.push(
      normalizeUnifiedJob(
        {
          id: `career-${company.slug}-${Buffer.from(rawHeading)
            .toString("base64url")
            .slice(0, 14)}`,
          title: rawHeading,
          company: company.name,
          location: geo.location,
          country: geo.country,
          state: geo.state,
          city: geo.city,
          jobType: rawHeading.toLowerCase().includes("intern")
            ? "Internship"
            : "Full-time",
          workMode,
          remoteScope,
          experience: inferExperience(rawHeading, contextSnippet),
          salaryMin: null,
          salaryMax: null,
          currency: "INR",
          description:
            contextSnippet ||
            `${rawHeading} opening at ${company.name} (${geo.location}).`,
          skills: extractSkills(
            `${rawHeading} ${contextSnippet}`,
            company.techStack
          ),
          postedAt: new Date().toISOString(),
          source: `${company.name} Official Careers`,
          sourceUrl: company.careersUrl,
          applyUrl: company.careersUrl,
          isRemote: isRem,
          isVerified: true,
          isDirectCompany: true,
        },
        "DIRECT COMPANY CAREER"
      )
    );
  }

  return jobs;
}

async function isRobotsAllowed(
  baseUrl: string,
  targetPath: string
): Promise<boolean> {
  try {
    const origin = new URL(baseUrl).origin;
    const res = await fetch(`${origin}/robots.txt`, {
      headers: { "User-Agent": "DevJobsFinderBot/1.0" },
      signal: AbortSignal.timeout(2000),
      cache: "no-store",
    });
    if (!res.ok) return true;
    const text = await res.text();
    const lines = text.split("\n").map((l) => l.trim());
    let inWildcard = false;
    for (const line of lines) {
      if (/^user-agent:\s*\*/i.test(line)) {
        inWildcard = true;
      } else if (/^user-agent:/i.test(line)) {
        inWildcard = false;
      } else if (inWildcard && /^disallow:/i.test(line)) {
        const rule = line.split(":")[1]?.trim();
        if (rule && rule !== "/" && targetPath.startsWith(rule)) {
          return false;
        }
        if (rule === "/") return false;
      }
    }
    return true;
  } catch {
    return true;
  }
}

export async function verifySingleCompanyCareerPage(
  slug: string
): Promise<{ company: ManagedCompany; jobs: UnifiedJob[] }> {
  const company = companyRegistry.get(slug);
  if (!company) {
    throw new Error(`Company ${slug} not found`);
  }

  const now = new Date().toISOString();
  try {
    const urlObj = new URL(company.careersUrl);
    const allowed = await isRobotsAllowed(company.careersUrl, urlObj.pathname);
    if (!allowed) {
      company.careerCheckStatus = "blocked";
      company.lastCheckedAt = now;
      company.lastError = "Disallowed by robots.txt";
      companyRegistry.set(slug, company);
      return { company, jobs: [] };
    }

    const res = await fetch(company.careersUrl, {
      headers: {
        "User-Agent": "Mozilla/5.0 (compatible; DevJobsFinderBot/1.0)",
      },
      signal: AbortSignal.timeout(5000),
      cache: "no-store",
    });

    company.httpStatus = res.status;
    company.lastCheckedAt = now;

    if (res.status === 403 || res.status === 429) {
      company.careerCheckStatus = "blocked";
      company.lastError = `HTTP ${res.status} (Access restricted — direct link preserved)`;
      companyRegistry.set(slug, company);
      return { company, jobs: [] };
    }

    if (!res.ok) {
      company.careerCheckStatus = "error";
      company.lastError = `HTTP ${res.status}`;
      companyRegistry.set(slug, company);
      return { company, jobs: [] };
    }

    const html = await res.text();
    const { jobs: ldJobs, expiredCount } = extractJsonLdJobPostings(
      html,
      company
    );
    const extracted =
      ldJobs.length > 0 ? ldJobs : extractHtmlJobListings(html, company);

    company.careerCheckStatus = extracted.length > 0 ? "verified" : "accessible";
    company.lastSuccessfulCrawl = now;
    company.discoveredJobsCount = extracted.length + expiredCount;
    company.activeJobsCount = extracted.length;
    company.expiredJobsCount = expiredCount;
    company.lastError = undefined;
    companyRegistry.set(slug, company);

    return { company, jobs: extracted };
  } catch (err) {
    company.careerCheckStatus = "error";
    company.lastCheckedAt = now;
    company.lastError = err instanceof Error ? err.message : "Network error";
    companyRegistry.set(slug, company);
    return { company, jobs: [] };
  }
}

export async function crawlGujaratCareerPages(): Promise<UnifiedJob[]> {
  const gujaratCompanies = getAllManagedCompanies().filter(
    (c) => c.isGujaratBased && c.atsType === "none"
  );

  // Prioritize Ahmedabad, GIFT City, Gandhinagar & Surat IT companies
  const sorted = [...gujaratCompanies].sort((a, b) => {
    const score = (c: ManagedCompany) => {
      const h = `${c.headquarters} ${c.indiaHubs.join(" ")}`.toLowerCase();
      if (h.includes("ahmedabad") || h.includes("gift city") || h.includes("gandhinagar")) return 2;
      if (h.includes("surat")) return 1;
      return 0;
    };
    return score(b) - score(a);
  });

  const jobs: UnifiedJob[] = [];
  const batchSize = 10;
  for (let i = 0; i < sorted.length; i += batchSize) {
    const batch = sorted.slice(i, i + batchSize);
    const results = await Promise.allSettled(
      batch.map((c) => verifySingleCompanyCareerPage(c.slug))
    );
    for (const r of results) {
      if (r.status === "fulfilled") {
        jobs.push(...r.value.jobs);
      }
    }
  }
  return jobs;
}
