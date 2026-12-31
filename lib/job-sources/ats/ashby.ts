import { UnifiedJob } from "@/types/job";
import { parseLocation } from "@/lib/locations";
import {
  classifyRemoteScope,
  extractSkills,
  inferExperience,
  normalizeJobType,
} from "@/lib/adapters/helpers";
import { normalizeUnifiedJob } from "../normalizers/job-normalizer";

interface AshbyJob {
  id: string;
  title: string;
  department?: string;
  team?: string;
  employmentType?: string;
  location?: string;
  publishedAt?: string;
  isListed?: boolean;
  isRemote?: boolean;
  workplaceType?: string;
  jobUrl: string;
  applyUrl?: string;
  descriptionPlain?: string;
}

export const ASHBY_COMPANIES = [
  { slug: "linear", name: "Linear", techStack: ["React", "TypeScript", "MobX", "Node.js"] },
  { slug: "ramp", name: "Ramp", techStack: ["React", "TypeScript", "Next.js", "Python"] },
  { slug: "replit", name: "Replit", techStack: ["React", "TypeScript", "Next.js", "Go"] },
  { slug: "supabase", name: "Supabase", techStack: ["React", "Next.js", "TypeScript", "PostgreSQL"] },
];

export async function fetchAshbyJobs(): Promise<UnifiedJob[]> {
  const results = await Promise.allSettled(
    ASHBY_COMPANIES.map(async (comp): Promise<UnifiedJob[]> => {
      const res = await fetch(
        `https://api.ashbyhq.com/posting-api/job-board/${comp.slug}`,
        {
          headers: { "User-Agent": "DevJobsFinder/1.0" },
          signal: AbortSignal.timeout(8000),
          cache: "no-store",
        }
      );
      if (!res.ok) return [];
      const data = (await res.json()) as { jobs?: AshbyJob[] };
      return (data.jobs ?? [])
        .filter((j) =>
          /frontend|front-end|react|next|typescript|javascript|web|ui |php|laravel|symfony|wordpress|fullstack|full-stack|software engineer/i.test(
            j.title
          )
        )
        .slice(0, 12)
        .map((j) => {
          const locRaw = j.location || (j.isRemote ? "Remote" : "Global");
          const parsed = parseLocation(locRaw);
          const isRem = Boolean(j.isRemote) || locRaw.toLowerCase().includes("remote");
          const { workMode, remoteScope } = classifyRemoteScope(locRaw, isRem);
          const desc = j.descriptionPlain || "";
          return normalizeUnifiedJob(
            {
              id: `ashby-${comp.slug}-${j.id}`,
              externalId: j.id,
              title: j.title,
              company: comp.name,
              location: locRaw,
              country: parsed.country,
              state: parsed.state,
              city: parsed.city,
              jobType: normalizeJobType(j.employmentType),
              workMode,
              remoteScope,
              experience: inferExperience(j.title, desc),
              salaryMin: null,
              salaryMax: null,
              currency: "USD",
              description: desc,
              skills: extractSkills(`${j.title} ${desc}`, comp.techStack),
              postedAt: j.publishedAt || new Date().toISOString(),
              source: `${comp.name} Careers (Ashby)`,
              sourceUrl: j.jobUrl,
              applyUrl: j.applyUrl || j.jobUrl,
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
