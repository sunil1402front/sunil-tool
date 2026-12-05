import { UnifiedJob } from "@/types/job";
import { parseLocation } from "@/lib/locations";
import {
  classifyRemoteScope,
  extractSkills,
  inferExperience,
  normalizeJobType,
} from "@/lib/adapters/helpers";
import { normalizeUnifiedJob } from "../normalizers/job-normalizer";

interface SmartRecruitersPosting {
  id: string;
  name: string;
  releasedDate?: string;
  location?: {
    city?: string;
    region?: string;
    country?: string;
    remote?: boolean;
  };
  typeOfEmployment?: { label?: string };
  experienceLevel?: { label?: string };
  ref?: string;
}

export async function fetchSmartRecruitersCompanyJobs(
  companySlug: string,
  companyName: string
): Promise<UnifiedJob[]> {
  const res = await fetch(
    `https://api.smartrecruiters.com/v1/companies/${encodeURIComponent(
      companySlug
    )}/postings?limit=25`,
    {
      headers: { "User-Agent": "DevJobsFinder/1.0" },
      signal: AbortSignal.timeout(8000),
      cache: "no-store",
    }
  );
  if (!res.ok) return [];
  const data = (await res.json()) as { content?: SmartRecruitersPosting[] };
  return (data.content ?? []).map((p) => {
    const locParts = [p.location?.city, p.location?.region, p.location?.country]
      .filter(Boolean)
      .join(", ");
    const locRaw = locParts || "Global";
    const parsed = parseLocation(locRaw);
    const isRem = Boolean(p.location?.remote);
    const { workMode, remoteScope } = classifyRemoteScope(locRaw, isRem);
    const url = `https://jobs.smartrecruiters.com/${companySlug}/${p.id}`;

    return normalizeUnifiedJob(
      {
        id: `sr-${companySlug.toLowerCase()}-${p.id}`,
        externalId: p.id,
        title: p.name,
        company: companyName,
        location: locRaw,
        country: parsed.country,
        state: parsed.state,
        city: parsed.city,
        jobType: normalizeJobType(p.typeOfEmployment?.label),
        workMode,
        remoteScope,
        experience: p.experienceLevel?.label || inferExperience(p.name),
        salaryMin: null,
        salaryMax: null,
        currency: parsed.isIndia ? "INR" : "USD",
        description: `${p.name} at ${companyName} (${locRaw}).`,
        skills: extractSkills(p.name),
        postedAt: p.releasedDate || new Date().toISOString(),
        source: `${companyName} Careers (SmartRecruiters)`,
        sourceUrl: url,
        applyUrl: url,
        isRemote: isRem,
        isVerified: true,
        isDirectCompany: true,
      },
      "DIRECT COMPANY CAREER"
    );
  });
}
