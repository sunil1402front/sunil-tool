import { UnifiedJob } from "@/types/job";
import { parseLocation } from "@/lib/locations";
import {
  classifyRemoteScope,
  extractSkills,
  inferExperience,
  isTargetDeveloperRole,
  normalizeJobType,
} from "@/lib/adapters/helpers";
import { normalizeUnifiedJob } from "../normalizers/job-normalizer";

interface WorkableWidgetJob {
  title: string;
  shortcode: string;
  employment_type?: string;
  telecommuting?: boolean;
  department?: string;
  url: string;
  application_url?: string;
  published_on?: string;
  created_at?: string;
  country?: string;
  city?: string;
  state?: string;
  experience?: string;
}

export const WORKABLE_COMPANIES = [
  { slug: "huggingface", name: "Hugging Face", techStack: ["TypeScript", "React", "Next.js", "Python"] },
  { slug: "canonical", name: "Canonical", techStack: ["React", "TypeScript", "JavaScript", "Python"] },
  { slug: "mindinventory", name: "MindInventory", techStack: ["React", "Next.js", "PHP", "Laravel"] },
  { slug: "tatvasoft", name: "TatvaSoft", techStack: ["React", "PHP", "Laravel", "Node.js"] },
  { slug: "simform", name: "Simform", techStack: ["React", "Next.js", "TypeScript", "Node.js"] },
  { slug: "bacancy", name: "Bacancy Technology", techStack: ["React", "Next.js", "PHP", "Laravel"] },
];

export async function fetchWorkableJobs(): Promise<UnifiedJob[]> {
  const results = await Promise.allSettled(
    WORKABLE_COMPANIES.map(async (comp): Promise<UnifiedJob[]> => {
      const res = await fetch(
        `https://apply.workable.com/api/v1/widget/accounts/${encodeURIComponent(comp.slug)}`,
        {
          headers: { "User-Agent": "DevJobsFinder/1.0" },
          signal: AbortSignal.timeout(8000),
          next: { revalidate: 1800 },
        }
      );
      if (!res.ok) return [];
      const data = (await res.json()) as { jobs?: WorkableWidgetJob[] };
      return (data.jobs ?? [])
        .filter((j) =>
          isTargetDeveloperRole(
            j.title || "",
            j.department || "",
            comp.techStack
          )
        )
        .slice(0, 15)
        .map((j) => {
          const locRaw =
            [j.city, j.state, j.country].filter(Boolean).join(", ") ||
            (j.telecommuting ? "Remote" : "Global");
          const parsed = parseLocation(locRaw);
          const isRem = Boolean(j.telecommuting) || locRaw.toLowerCase().includes("remote");
          const { workMode, remoteScope } = classifyRemoteScope(locRaw, isRem);
          const applyUrl = j.application_url || j.url;

          return normalizeUnifiedJob(
            {
              id: `workable-${comp.slug}-${j.shortcode}`,
              externalId: j.shortcode,
              title: j.title,
              company: comp.name,
              location: locRaw,
              country: parsed.country || j.country || "Global",
              state: parsed.state || j.state || "",
              city: parsed.city || j.city || "",
              jobType: normalizeJobType(j.employment_type),
              workMode,
              remoteScope,
              experience: j.experience?.trim() || inferExperience(j.title),
              salaryMin: null,
              salaryMax: null,
              currency: parsed.isIndia ? "INR" : "USD",
              description: `${j.title}${j.department ? ` — ${j.department}` : ""} at ${comp.name} (${locRaw}).`,
              skills: extractSkills(`${j.title} ${j.department || ""}`),
              postedAt: j.published_on || j.created_at || new Date().toISOString(),
              source: `${comp.name} Careers (Workable)`,
              sourceUrl: j.url,
              applyUrl,
              isRemote: isRem,
              isVerified: true,
              isDirectCompany: true,
            },
            "DIRECT COMPANY CAREER"
          );
        });
    })
  );

  const jobs: UnifiedJob[] = [];
  for (const r of results) {
    if (r.status === "fulfilled") jobs.push(...r.value);
  }
  return jobs;
}
