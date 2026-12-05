import { UnifiedJob } from "@/types/job";
import { parseLocation } from "@/lib/locations";
import { stripHtml } from "@/lib/utils";
import {
  classifyRemoteScope,
  extractSkills,
  inferExperience,
} from "./helpers";

interface MuseJob {
  id: number;
  name: string;
  contents?: string;
  publication_date?: string;
  refs?: { landing_page?: string };
  company?: { name?: string };
  locations?: Array<{ name?: string }>;
  levels?: Array<{ name?: string }>;
}

export async function fetchTheMuseJobs(): Promise<UnifiedJob[]> {
  const apiKey = process.env.THEMUSE_API_KEY;
  const base = "https://www.themuse.com/api/public/jobs?category=Software%20Engineering&page=1";
  const url = apiKey ? `${base}&api_key=${encodeURIComponent(apiKey)}` : base;

  const res = await fetch(url, {
    headers: {
      "User-Agent": "DevJobsFinder/1.0",
      Accept: "application/json",
    },
    signal: AbortSignal.timeout(8000),
    next: { revalidate: 1800 },
  });

  if (!res.ok) {
    throw new Error(`The Muse API returned HTTP ${res.status}`);
  }

  const data = (await res.json()) as { results?: MuseJob[] };
  return (data.results ?? []).slice(0, 30).map((j) => {
    const locRaw = j.locations?.[0]?.name || "Flexible / Remote";
    const parsed = parseLocation(locRaw);
    const isRem = locRaw.toLowerCase().includes("remote") || locRaw.toLowerCase().includes("flexible");
    const { workMode, remoteScope } = classifyRemoteScope(locRaw, isRem);
    const cleanDesc = stripHtml(j.contents || "");
    const landing = j.refs?.landing_page || `https://www.themuse.com/jobs`;

    return {
      id: `themuse-${j.id}`,
      title: j.name,
      company: j.company?.name || "Company",
      location: locRaw,
      country: parsed.country,
      state: parsed.state,
      city: parsed.city,
      jobType: "Full-time",
      workMode,
      remoteScope,
      experience: j.levels?.[0]?.name || inferExperience(j.name, cleanDesc),
      salaryMin: null,
      salaryMax: null,
      currency: "USD",
      description: cleanDesc,
      skills: extractSkills(`${j.name} ${cleanDesc}`),
      postedAt: j.publication_date || new Date().toISOString(),
      source: "The Muse",
      sourceUrl: landing,
      applyUrl: landing,
      isRemote: isRem,
      isVerified: true,
    };
  });
}
