import { UnifiedJob } from "@/types/job";
import { parseLocation } from "@/lib/locations";
import { stripHtml } from "@/lib/utils";
import {
  classifyRemoteScope,
  extractSkills,
  inferExperience,
  normalizeJobType,
} from "./helpers";

interface AdzunaJob {
  id: string;
  title: string;
  company?: { display_name?: string };
  location?: { display_name?: string };
  description?: string;
  redirect_url: string;
  created: string;
  salary_min?: number;
  salary_max?: number;
  contract_type?: string;
}

export function isAdzunaConfigured(): boolean {
  return Boolean(process.env.ADZUNA_APP_ID && process.env.ADZUNA_APP_KEY);
}

export async function fetchAdzunaJobs(): Promise<UnifiedJob[]> {
  const appId = process.env.ADZUNA_APP_ID;
  const appKey = process.env.ADZUNA_APP_KEY;
  if (!appId || !appKey) {
    return [];
  }

  // Fetch India + US developer jobs when configured
  const countries = [
    { code: "in", currency: "INR", label: "India" },
    { code: "us", currency: "USD", label: "United States" },
  ];

  const all: UnifiedJob[] = [];
  for (const c of countries) {
    const url = `https://api.adzuna.com/v1/api/jobs/${c.code}/search/1?app_id=${encodeURIComponent(
      appId
    )}&app_key=${encodeURIComponent(
      appKey
    )}&results_per_page=30&what=${encodeURIComponent("react nextjs frontend php laravel web developer")}`;

    const res = await fetch(url, {
      signal: AbortSignal.timeout(8000),
      next: { revalidate: 1800 },
    });
    if (!res.ok) continue;
    const data = (await res.json()) as { results?: AdzunaJob[] };
    for (const j of data.results ?? []) {
      const locRaw = j.location?.display_name || c.label;
      const parsed = parseLocation(locRaw);
      const isRem =
        locRaw.toLowerCase().includes("remote") ||
        j.title.toLowerCase().includes("remote");
      const { workMode, remoteScope } = classifyRemoteScope(locRaw, isRem);
      const cleanDesc = stripHtml(j.description || "");
      all.push({
        id: `adzuna-${c.code}-${j.id}`,
        title: stripHtml(j.title),
        company: j.company?.display_name || "Employer",
        location: locRaw,
        country: parsed.country || c.label,
        state: parsed.state,
        city: parsed.city,
        jobType: normalizeJobType(j.contract_type),
        workMode,
        remoteScope,
        experience: inferExperience(j.title, cleanDesc),
        salaryMin: j.salary_min ?? null,
        salaryMax: j.salary_max ?? null,
        currency: c.currency,
        description: cleanDesc,
        skills: extractSkills(`${j.title} ${cleanDesc}`),
        postedAt: j.created || new Date().toISOString(),
        source: "Adzuna",
        sourceUrl: j.redirect_url,
        applyUrl: j.redirect_url,
        isRemote: isRem,
        isVerified: true,
      });
    }
  }
  return all;
}
