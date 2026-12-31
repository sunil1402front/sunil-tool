import { UnifiedJob } from "@/types/job";
import { parseLocation } from "@/lib/locations";
import { stripHtml } from "@/lib/utils";
import {
  classifyRemoteScope,
  extractSkills,
  inferExperience,
  isTargetDeveloperRole,
  normalizeJobType,
} from "./helpers";

interface HimalayasJob {
  title: string;
  excerpt?: string;
  description?: string;
  companyName?: string;
  companyLogo?: string;
  employmentType?: string;
  minSalary?: number | null;
  maxSalary?: number | null;
  currency?: string;
  seniority?: string[];
  locationRestrictions?: string[];
  categories?: string[];
  pubDate?: number;
  applicationLink?: string;
  guid?: string;
}

export async function fetchHimalayasJobs(): Promise<UnifiedJob[]> {
  const res = await fetch("https://himalayas.app/jobs/api?limit=50", {
    headers: { "User-Agent": "DevJobsFinder/1.0" },
    signal: AbortSignal.timeout(10000),
    next: { revalidate: 900 },
  });

  if (!res.ok) {
    throw new Error(`Himalayas API returned HTTP ${res.status}`);
  }

  const data = (await res.json()) as { jobs?: HimalayasJob[] };
  const list = data.jobs ?? [];

  return list
    .filter((j) =>
      isTargetDeveloperRole(j.title || "", j.excerpt || j.description || "", j.categories || [])
    )
    .map((j, idx) => {
      const locRaw =
        j.locationRestrictions && j.locationRestrictions.length > 0
          ? j.locationRestrictions.join(", ")
          : "Worldwide";
      const parsed = parseLocation(locRaw);
      const { workMode, remoteScope } = classifyRemoteScope(locRaw, true);
      const cleanDesc = stripHtml(j.description || j.excerpt || "");
      const link = j.applicationLink || j.guid || "";

      return {
        id: `himalayas-${idx}-${Buffer.from(link || j.title).toString("base64url").slice(0, 12)}`,
        title: j.title,
        company: j.companyName || "Company",
        companyLogo: j.companyLogo || null,
        location: locRaw,
        country: parsed.country,
        state: parsed.state,
        city: parsed.city,
        jobType: normalizeJobType(j.employmentType),
        workMode,
        remoteScope,
        experience:
          j.seniority && j.seniority.length > 0
            ? j.seniority.join(", ")
            : inferExperience(j.title, cleanDesc),
        salaryMin: j.minSalary ?? null,
        salaryMax: j.maxSalary ?? null,
        currency: j.currency || "USD",
        description: cleanDesc,
        skills: extractSkills(`${j.title} ${cleanDesc}`, j.categories || []),
        postedAt: j.pubDate
          ? new Date(j.pubDate * 1000).toISOString()
          : new Date().toISOString(),
        source: "Himalayas",
        sourceUrl: j.guid || link,
        applyUrl: link,
        isRemote: true,
        isVerified: true,
      };
    });
}
