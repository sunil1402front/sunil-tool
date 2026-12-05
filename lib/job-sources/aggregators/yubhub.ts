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

export function isYubHubConfigured(): boolean {
  return Boolean(process.env.YUBHUB_API_KEY && process.env.YUBHUB_API_URL);
}

interface YubHubJob {
  id?: string | number;
  title?: string;
  company?: string;
  location?: string;
  description?: string;
  url?: string;
  apply_url?: string;
  posted_at?: string;
  job_type?: string;
  remote?: boolean;
}

export async function fetchYubHubJobs(): Promise<UnifiedJob[]> {
  const apiUrl = process.env.YUBHUB_API_URL;
  const apiKey = process.env.YUBHUB_API_KEY;
  if (!apiUrl || !apiKey) return [];

  const res = await fetch(apiUrl, {
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "User-Agent": "DevJobsFinder/1.0",
    },
    signal: AbortSignal.timeout(8000),
    cache: "no-store",
  });
  if (!res.ok) {
    throw new Error(`YubHub API returned HTTP ${res.status}`);
  }
  const data = (await res.json()) as { jobs?: YubHubJob[]; data?: YubHubJob[] };
  const list = data.jobs ?? data.data ?? [];

  return list
    .filter((j) => j.title && j.url)
    .map((j, idx) => {
      const locRaw = j.location || "Remote";
      const parsed = parseLocation(locRaw);
      const isRem = Boolean(j.remote) || locRaw.toLowerCase().includes("remote");
      const { workMode, remoteScope } = classifyRemoteScope(locRaw, isRem);
      const cleanDesc = stripHtml(j.description || "");
      return normalizeUnifiedJob(
        {
          id: `yubhub-${j.id || idx}`,
          externalId: String(j.id || idx),
          title: j.title!,
          company: j.company || "Employer",
          location: locRaw,
          country: parsed.country,
          state: parsed.state,
          city: parsed.city,
          jobType: normalizeJobType(j.job_type),
          workMode,
          remoteScope,
          experience: inferExperience(j.title!, cleanDesc),
          salaryMin: null,
          salaryMax: null,
          currency: parsed.isIndia ? "INR" : "USD",
          description: cleanDesc,
          skills: extractSkills(`${j.title} ${cleanDesc}`),
          postedAt: j.posted_at || new Date().toISOString(),
          source: "YubHub API",
          sourceUrl: j.url!,
          applyUrl: j.apply_url || j.url!,
          isRemote: isRem,
          isVerified: true,
        },
        "AUTHORIZED JOB FEED"
      );
    });
}
