import { UnifiedJob } from "@/types/job";
import { parseLocation } from "@/lib/locations";
import { classifyRemoteScope, extractSkills, inferExperience } from "./helpers";

export function isUsaJobsConfigured(): boolean {
  return Boolean(process.env.USAJOBS_API_KEY && process.env.USAJOBS_USER_AGENT);
}

interface UsaJobsResult {
  MatchedObjectId: string;
  MatchedObjectDescriptor: {
    PositionTitle: string;
    OrganizationName: string;
    PositionLocationDisplay: string;
    PositionURI: string;
    ApplyURI?: string[];
    PublicationStartDate: string;
    PositionRemuneration?: Array<{
      MinimumRange?: string;
      MaximumRange?: string;
    }>;
    UserArea?: {
      Details?: {
        JobSummary?: string;
      };
    };
  };
}

export async function fetchUsaJobs(): Promise<UnifiedJob[]> {
  const apiKey = process.env.USAJOBS_API_KEY;
  const userAgent = process.env.USAJOBS_USER_AGENT;
  if (!apiKey || !userAgent) return [];

  const res = await fetch(
    "https://data.usajobs.gov/api/search?Keyword=Software%20Developer&ResultsPerPage=20",
    {
      headers: {
        "Authorization-Key": apiKey,
        "User-Agent": userAgent,
        Host: "data.usajobs.gov",
      },
      signal: AbortSignal.timeout(8000),
      next: { revalidate: 1800 },
    }
  );
  if (!res.ok) {
    throw new Error(`USAJOBS API returned HTTP ${res.status}`);
  }
  const data = (await res.json()) as {
    SearchResult?: { SearchResultItems?: UsaJobsResult[] };
  };

  return (data.SearchResult?.SearchResultItems ?? []).map((item) => {
    const d = item.MatchedObjectDescriptor;
    const locRaw = d.PositionLocationDisplay || "United States";
    const parsed = parseLocation(locRaw);
    const isRem = locRaw.toLowerCase().includes("remote");
    const { workMode, remoteScope } = classifyRemoteScope(locRaw, isRem);
    const summary = d.UserArea?.Details?.JobSummary || "";
    const remun = d.PositionRemuneration?.[0];

    return {
      id: `usajobs-${item.MatchedObjectId}`,
      title: d.PositionTitle,
      company: d.OrganizationName,
      location: locRaw,
      country: "United States",
      state: parsed.state,
      city: parsed.city,
      jobType: "Full-time",
      workMode,
      remoteScope,
      experience: inferExperience(d.PositionTitle, summary),
      salaryMin: remun?.MinimumRange ? Number(remun.MinimumRange) : null,
      salaryMax: remun?.MaximumRange ? Number(remun.MaximumRange) : null,
      currency: "USD",
      description: summary,
      skills: extractSkills(`${d.PositionTitle} ${summary}`),
      postedAt: d.PublicationStartDate || new Date().toISOString(),
      source: "USAJOBS",
      sourceUrl: d.PositionURI,
      applyUrl: d.ApplyURI?.[0] || d.PositionURI,
      isRemote: isRem,
      isVerified: true,
    };
  });
}
