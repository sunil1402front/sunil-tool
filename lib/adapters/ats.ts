import { COMPANY_DIRECTORY } from "@/lib/companies";
import { parseLocation } from "@/lib/locations";
import { stripHtml } from "@/lib/utils";
import { UnifiedJob } from "@/types/job";
import {
  classifyRemoteScope,
  extractSkills,
  inferExperience,
  normalizeJobType,
} from "./helpers";

interface GreenhouseJob {
  id: number;
  title: string;
  absolute_url: string;
  updated_at: string;
  location?: { name?: string };
  content?: string;
}

interface LeverPosting {
  id: string;
  text: string;
  hostedUrl: string;
  applyUrl?: string;
  createdAt?: number;
  descriptionPlain?: string;
  categories?: {
    commitment?: string;
    location?: string;
    team?: string;
  };
}

const DEV_KEYWORDS = [
  "frontend",
  "front-end",
  "front end",
  "react",
  "next.js",
  "nextjs",
  "javascript",
  "typescript",
  "ui ",
  "web developer",
  "web engineer",
  "php",
  "laravel",
  "symfony",
  "wordpress",
  "full stack",
  "full-stack",
  "fullstack",
  "software engineer",
  "software developer",
];

function isDevRelevant(title: string): boolean {
  const lower = title.toLowerCase();
  return DEV_KEYWORDS.some((kw) => lower.includes(kw));
}

export async function fetchCompanyAtsJobs(): Promise<UnifiedJob[]> {
  const atsCompanies = COMPANY_DIRECTORY.filter(
    (c) => (c.atsType === "greenhouse" || c.atsType === "lever") && c.atsToken
  );

  const results = await Promise.allSettled(
    atsCompanies.map(async (company): Promise<UnifiedJob[]> => {
      if (company.atsType === "greenhouse") {
        const res = await fetch(
          `https://boards-api.greenhouse.io/v1/boards/${company.atsToken}/jobs?content=true`,
          {
            headers: { "User-Agent": "DevJobsFinder/1.0" },
            signal: AbortSignal.timeout(8000),
            cache: "no-store",
          }
        );
        if (!res.ok) return [];
        const data = (await res.json()) as { jobs?: GreenhouseJob[] };
        return (data.jobs ?? [])
          .filter((j) => isDevRelevant(j.title))
          .slice(0, 15)
          .map((j) => {
            const locRaw = j.location?.name || company.headquarters;
            const parsed = parseLocation(locRaw);
            const isRem = locRaw.toLowerCase().includes("remote");
            const { workMode, remoteScope } = classifyRemoteScope(locRaw, isRem);
            const cleanDesc = stripHtml(j.content || "");
            return {
              id: `gh-${company.slug}-${j.id}`,
              title: j.title,
              company: company.name,
              location: locRaw,
              country: parsed.country,
              state: parsed.state,
              city: parsed.city,
              jobType: "Full-time",
              workMode,
              remoteScope,
              experience: inferExperience(j.title, cleanDesc),
              salaryMin: null,
              salaryMax: null,
              currency: parsed.isIndia ? "INR" : "USD",
              description: cleanDesc,
              skills: extractSkills(`${j.title} ${cleanDesc}`, company.techStack),
              postedAt: j.updated_at || new Date().toISOString(),
              source: `${company.name} Careers (Greenhouse)`,
              sourceUrl: j.absolute_url,
              applyUrl: j.absolute_url,
              isRemote: isRem,
              isVerified: true,
              isDirectCompany: true,
            };
          });
      }

      if (company.atsType === "lever") {
        const res = await fetch(
          `https://api.lever.co/v0/postings/${company.atsToken}?mode=json`,
          {
            headers: { "User-Agent": "DevJobsFinder/1.0" },
            signal: AbortSignal.timeout(8000),
            cache: "no-store",
          }
        );
        if (!res.ok) return [];
        const postings = (await res.json()) as LeverPosting[];
        return postings
          .filter((p) => isDevRelevant(p.text))
          .slice(0, 20)
          .map((p) => {
            const locRaw = p.categories?.location || company.headquarters;
            const parsed = parseLocation(locRaw);
            const isRem = locRaw.toLowerCase().includes("remote");
            const { workMode, remoteScope } = classifyRemoteScope(locRaw, isRem);
            const cleanDesc = p.descriptionPlain || "";
            return {
              id: `lever-${company.slug}-${p.id}`,
              title: p.text,
              company: company.name,
              location: locRaw,
              country: parsed.country,
              state: parsed.state,
              city: parsed.city,
              jobType: normalizeJobType(p.categories?.commitment),
              workMode,
              remoteScope,
              experience: inferExperience(p.text, cleanDesc),
              salaryMin: null,
              salaryMax: null,
              currency: parsed.isIndia ? "INR" : "USD",
              description: cleanDesc,
              skills: extractSkills(`${p.text} ${cleanDesc}`, company.techStack),
              postedAt: p.createdAt
                ? new Date(p.createdAt).toISOString()
                : new Date().toISOString(),
              source: `${company.name} Careers (Lever)`,
              sourceUrl: p.hostedUrl,
              applyUrl: p.applyUrl || p.hostedUrl,
              isRemote: isRem,
              isVerified: true,
              isDirectCompany: true,
            };
          });
      }

      return [];
    })
  );

  const jobs: UnifiedJob[] = [];
  for (const r of results) {
    if (r.status === "fulfilled") {
      jobs.push(...r.value);
    }
  }
  return jobs;
}
