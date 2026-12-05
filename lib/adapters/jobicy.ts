import { UnifiedJob } from "@/types/job";
import { parseLocation } from "@/lib/locations";
import { stripHtml } from "@/lib/utils";
import {
  classifyRemoteScope,
  extractSkills,
  inferExperience,
  normalizeJobType,
} from "./helpers";

interface JobicyJob {
  id: number;
  url: string;
  jobTitle: string;
  companyName: string;
  companyLogo?: string;
  jobIndustry?: string[];
  jobType?: string[];
  jobGeo?: string;
  jobLevel?: string;
  jobExcerpt?: string;
  jobDescription?: string;
  pubDate?: string;
  annualSalaryMin?: string;
  annualSalaryMax?: string;
  salaryCurrency?: string;
}

export async function fetchJobicyJobs(): Promise<UnifiedJob[]> {
  const res = await fetch(
    "https://jobicy.com/api/v2/remote-jobs?count=50&industry=dev",
    {
      headers: { "User-Agent": "DevJobsFinder/1.0" },
      signal: AbortSignal.timeout(10000),
      next: { revalidate: 900 },
    }
  );
  if (!res.ok) {
    throw new Error(`Jobicy API returned HTTP ${res.status}`);
  }
  const data = (await res.json()) as { jobs?: JobicyJob[] };
  const jobs = data.jobs ?? [];

  return jobs.map((j) => {
    const locRaw = j.jobGeo || "Anywhere";
    const parsed = parseLocation(locRaw);
    const { workMode, remoteScope } = classifyRemoteScope(locRaw, true);
    const cleanDesc = stripHtml(j.jobDescription || j.jobExcerpt || "");
    const minSal = j.annualSalaryMin ? Number(j.annualSalaryMin) : null;
    const maxSal = j.annualSalaryMax ? Number(j.annualSalaryMax) : null;

    return {
      id: `jobicy-${j.id}`,
      title: j.jobTitle,
      company: j.companyName,
      companyLogo: j.companyLogo || undefined,
      location: locRaw,
      country: parsed.country,
      state: parsed.state,
      city: parsed.city,
      jobType: normalizeJobType(j.jobType?.[0]),
      workMode,
      remoteScope,
      experience: j.jobLevel || inferExperience(j.jobTitle, cleanDesc),
      salaryMin: minSal && !Number.isNaN(minSal) ? minSal : null,
      salaryMax: maxSal && !Number.isNaN(maxSal) ? maxSal : null,
      currency: j.salaryCurrency || "USD",
      description: cleanDesc,
      skills: extractSkills(`${j.jobTitle} ${cleanDesc}`),
      postedAt: j.pubDate
        ? new Date(j.pubDate).toISOString()
        : new Date().toISOString(),
      source: "Jobicy",
      sourceUrl: j.url,
      applyUrl: j.url,
      isRemote: true,
      isVerified: true,
    };
  });
}
