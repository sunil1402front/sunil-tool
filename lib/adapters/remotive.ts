import { UnifiedJob } from "@/types/job";
import { parseLocation } from "@/lib/locations";
import { stripHtml } from "@/lib/utils";
import {
  classifyRemoteScope,
  extractSkills,
  inferExperience,
  normalizeJobType,
} from "./helpers";

interface RemotiveJob {
  id: number;
  url: string;
  title: string;
  company_name: string;
  company_logo?: string;
  category: string;
  tags?: string[];
  job_type: string;
  publication_date: string;
  candidate_required_location: string;
  salary?: string;
  description: string;
}

export async function fetchRemotiveJobs(): Promise<UnifiedJob[]> {
  const res = await fetch(
    "https://remotive.com/api/remote-jobs?category=software-dev&limit=100",
    {
      headers: { "User-Agent": "DevJobsFinder/1.0" },
      signal: AbortSignal.timeout(10000),
      next: { revalidate: 900 },
    }
  );
  if (!res.ok) {
    throw new Error(`Remotive API returned HTTP ${res.status}`);
  }
  const data = (await res.json()) as { jobs?: RemotiveJob[] };
  const jobs = data.jobs ?? [];

  return jobs.map((j) => {
    const locRaw = j.candidate_required_location || "Worldwide";
    const parsed = parseLocation(locRaw);
    const { workMode, remoteScope } = classifyRemoteScope(locRaw, true);
    const cleanDesc = stripHtml(j.description || "");
    return {
      id: `remotive-${j.id}`,
      title: j.title,
      company: j.company_name,
      companyLogo: j.company_logo || undefined,
      location: locRaw,
      country: parsed.country,
      state: parsed.state,
      city: parsed.city,
      jobType: normalizeJobType(j.job_type),
      workMode,
      remoteScope,
      experience: inferExperience(j.title, cleanDesc),
      salaryMin: null,
      salaryMax: null,
      currency: "USD",
      description: cleanDesc,
      skills: extractSkills(`${j.title} ${cleanDesc}`, j.tags || []),
      postedAt: j.publication_date || new Date().toISOString(),
      source: "Remotive",
      sourceUrl: j.url,
      applyUrl: j.url,
      isRemote: true,
      isVerified: true,
    };
  });
}
