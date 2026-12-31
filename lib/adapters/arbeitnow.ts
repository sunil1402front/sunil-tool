import { UnifiedJob } from "@/types/job";
import { parseLocation } from "@/lib/locations";
import { stripHtml } from "@/lib/utils";
import {
  classifyRemoteScope,
  extractSkills,
  inferExperience,
  normalizeJobType,
} from "./helpers";

interface ArbeitnowJob {
  slug: string;
  company_name: string;
  title: string;
  description: string;
  remote: boolean;
  url: string;
  tags: string[];
  job_types: string[];
  location: string;
  created_at: number;
}

export async function fetchArbeitnowJobs(): Promise<UnifiedJob[]> {
  const pages = [1, 2];
  const responses = await Promise.allSettled(
    pages.map(async (p) => {
      const res = await fetch(
        `https://www.arbeitnow.com/api/job-board-api?page=${p}`,
        {
          headers: { "User-Agent": "DevJobsFinder/1.0" },
          signal: AbortSignal.timeout(10000),
          cache: "no-store",
        }
      );
      if (!res.ok) {
        throw new Error(`Arbeitnow API returned HTTP ${res.status}`);
      }
      const data = (await res.json()) as { data?: ArbeitnowJob[] };
      return data.data ?? [];
    })
  );

  const combined: ArbeitnowJob[] = [];
  for (const r of responses) {
    if (r.status === "fulfilled") combined.push(...r.value);
  }
  if (combined.length === 0) {
    throw new Error("Arbeitnow API returned 0 jobs");
  }
  const jobs = combined.slice(0, 120);

  return jobs.map((j) => {
    const locRaw = j.location || (j.remote ? "Remote" : "Europe");
    const parsed = parseLocation(locRaw);
    const { workMode, remoteScope } = classifyRemoteScope(locRaw, Boolean(j.remote));
    const cleanDesc = stripHtml(j.description || "");
    const postedIso = j.created_at
      ? new Date(j.created_at * 1000).toISOString()
      : new Date().toISOString();

    return {
      id: `arbeitnow-${j.slug}`,
      title: j.title,
      company: j.company_name,
      location: locRaw,
      country: parsed.country,
      state: parsed.state,
      city: parsed.city,
      jobType: normalizeJobType(j.job_types?.[0]),
      workMode,
      remoteScope,
      experience: inferExperience(j.title, cleanDesc),
      salaryMin: null,
      salaryMax: null,
      currency: "EUR",
      description: cleanDesc,
      skills: extractSkills(`${j.title} ${cleanDesc}`, j.tags || []),
      postedAt: postedIso,
      source: "Arbeitnow",
      sourceUrl: j.url,
      applyUrl: j.url,
      isRemote: Boolean(j.remote),
      isVerified: true,
      visaSponsorship: cleanDesc.toLowerCase().includes("visa"),
    };
  });
}
