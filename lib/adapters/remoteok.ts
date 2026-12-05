import { UnifiedJob } from "@/types/job";
import { parseLocation } from "@/lib/locations";
import { stripHtml } from "@/lib/utils";
import {
  classifyRemoteScope,
  extractSkills,
  inferExperience,
} from "./helpers";

interface RemoteOKItem {
  id?: string;
  slug?: string;
  company?: string;
  company_logo?: string;
  position?: string;
  tags?: string[];
  location?: string;
  salary_min?: number;
  salary_max?: number;
  date?: string;
  description?: string;
  url?: string;
  apply_url?: string;
}

export async function fetchRemoteOKJobs(): Promise<UnifiedJob[]> {
  const res = await fetch("https://remoteok.com/api", {
    headers: {
      "User-Agent": "DevJobsFinder/1.0 (https://github.com/devjobs-finder)",
      Accept: "application/json",
    },
    signal: AbortSignal.timeout(10000),
    next: { revalidate: 900 },
  });
  if (!res.ok) {
    throw new Error(`Remote OK API returned HTTP ${res.status}`);
  }
  const raw = (await res.json()) as RemoteOKItem[];
  // Element 0 on Remote OK API is a legal notice object without `position`
  const jobs = raw.filter((item) => Boolean(item.position && item.company)).slice(0, 50);

  return jobs.map((j, idx) => {
    const locRaw = j.location || "Worldwide";
    const parsed = parseLocation(locRaw);
    const { workMode, remoteScope } = classifyRemoteScope(locRaw, true);
    const cleanDesc = stripHtml(j.description || "");
    const title = j.position || "Developer";
    const url = j.url || `https://remoteok.com/remote-jobs/${j.slug || j.id}`;

    return {
      id: `remoteok-${j.id || idx}`,
      title,
      company: j.company || "Unknown",
      companyLogo: j.company_logo || undefined,
      location: locRaw,
      country: parsed.country,
      state: parsed.state,
      city: parsed.city,
      jobType: title.toLowerCase().includes("contract") ? "Contract" : "Full-time",
      workMode,
      remoteScope,
      experience: inferExperience(title, cleanDesc),
      salaryMin: j.salary_min && j.salary_min > 0 ? j.salary_min : null,
      salaryMax: j.salary_max && j.salary_max > 0 ? j.salary_max : null,
      currency: "USD",
      description: cleanDesc,
      skills: extractSkills(`${title} ${cleanDesc}`, j.tags || []),
      postedAt: j.date ? new Date(j.date).toISOString() : new Date().toISOString(),
      source: "Remote OK",
      sourceUrl: url,
      applyUrl: j.apply_url || url,
      isRemote: true,
      isVerified: true,
    };
  });
}
