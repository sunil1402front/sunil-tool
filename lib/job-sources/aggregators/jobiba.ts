import { UnifiedJob } from "@/types/job";
import { parseLocation } from "@/lib/locations";
import { stripHtml } from "@/lib/utils";
import {
  classifyRemoteScope,
  extractSkills,
  inferExperience,
  normalizeJobType,
} from "@/lib/adapters/helpers";
import { normalizeUnifiedJob } from "../normalizers/job-normalizer";

export function isJobibaConfigured(): boolean {
  return Boolean(process.env.JOBIBA_FEED_URL);
}

interface JobibaItem {
  id?: string | number;
  title?: string;
  company?: string;
  location?: string;
  description?: string;
  url?: string;
  apply_url?: string;
  published_at?: string;
  employment_type?: string;
}

export async function fetchJobibaJobs(): Promise<UnifiedJob[]> {
  const feedUrl = process.env.JOBIBA_FEED_URL;
  if (!feedUrl) return [];

  const res = await fetch(feedUrl, {
    headers: { "User-Agent": "DevJobsFinder/1.0" },
    signal: AbortSignal.timeout(8000),
    cache: "no-store",
  });
  if (!res.ok) {
    throw new Error(`Jobiba Feed returned HTTP ${res.status}`);
  }
  const data = (await res.json()) as { jobs?: JobibaItem[]; items?: JobibaItem[] };
  const list = data.jobs ?? data.items ?? [];

  return list
    .filter((j) => j.title && j.url)
    .map((j, idx) => {
      const locRaw = j.location || "Worldwide";
      const parsed = parseLocation(locRaw);
      const isRem = locRaw.toLowerCase().includes("remote");
      const { workMode, remoteScope } = classifyRemoteScope(locRaw, isRem);
      const cleanDesc = stripHtml(j.description || "");
      return normalizeUnifiedJob(
        {
          id: `jobiba-${j.id || idx}`,
          externalId: String(j.id || idx),
          title: j.title!,
          company: j.company || "Employer",
          location: locRaw,
          country: parsed.country,
          state: parsed.state,
          city: parsed.city,
          jobType: normalizeJobType(j.employment_type),
          workMode,
          remoteScope,
          experience: inferExperience(j.title!, cleanDesc),
          salaryMin: null,
          salaryMax: null,
          currency: parsed.isIndia ? "INR" : "USD",
          description: cleanDesc,
          skills: extractSkills(`${j.title} ${cleanDesc}`),
          postedAt: j.published_at || new Date().toISOString(),
          source: "Jobiba Feed",
          sourceUrl: j.url!,
          applyUrl: j.apply_url || j.url!,
          isRemote: isRem,
          isVerified: true,
        },
        "AUTHORIZED JOB FEED"
      );
    });
}
