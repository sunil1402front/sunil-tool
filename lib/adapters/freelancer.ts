import { FreelanceProject } from "@/types/job";
import { extractSkills } from "./helpers";

interface FreelancerProjectRaw {
  id: number;
  title: string;
  seo_url?: string;
  preview_description?: string;
  type?: string;
  budget?: {
    minimum?: number;
    maximum?: number;
  };
  currency?: {
    code?: string;
  };
  time_submitted?: number;
  bid_stats?: {
    bid_count?: number;
  };
  jobs?: Array<{ name?: string }>;
}

export async function fetchFreelancerProjects(
  query = "react nextjs frontend typescript"
): Promise<FreelanceProject[]> {
  const url = `https://www.freelancer.com/api/projects/0.1/projects/active/?limit=35&query=${encodeURIComponent(
    query
  )}&job_details=true&compact=true`;

  const res = await fetch(url, {
    headers: { "User-Agent": "DevJobsFinder/1.0" },
    signal: AbortSignal.timeout(10000),
    next: { revalidate: 600 },
  });

  if (!res.ok) {
    throw new Error(`Freelancer API returned HTTP ${res.status}`);
  }

  const data = (await res.json()) as {
    result?: { projects?: FreelancerProjectRaw[] };
  };

  return (data.result?.projects ?? []).map((p) => {
    const projectUrl = p.seo_url
      ? `https://www.freelancer.com/projects/${p.seo_url}`
      : `https://www.freelancer.com/projects/${p.id}`;
    const desc = p.preview_description || "";
    const rawSkills = (p.jobs ?? [])
      .map((j) => j.name || "")
      .filter(Boolean);

    return {
      id: `freelancer-${p.id}`,
      title: p.title,
      category: "Freelance Marketplace",
      budgetMin: p.budget?.minimum ?? null,
      budgetMax: p.budget?.maximum ?? null,
      currency: p.currency?.code || "USD",
      budgetType: p.type === "hourly" ? "Hourly" : "Fixed",
      skills: extractSkills(`${p.title} ${desc}`, rawSkills),
      description: desc,
      country: "Worldwide",
      postedAt: p.time_submitted
        ? new Date(p.time_submitted * 1000).toISOString()
        : new Date().toISOString(),
      source: "Freelancer.com",
      projectUrl,
      applyUrl: projectUrl,
      bidCount: p.bid_stats?.bid_count ?? null,
      isMarketplace: true,
    };
  });
}

export interface ExternalFreelancePlatform {
  id: string;
  name: string;
  apiStatus: string;
  description: string;
  buildSearchUrl: (keyword: string) => string;
}

export const EXTERNAL_FREELANCE_PLATFORMS: ExternalFreelancePlatform[] = [
  {
    id: "upwork",
    name: "Upwork",
    apiStatus: "OAuth Partner API only (no unauthenticated public feed) — verified search link",
    description: "Global marketplace for React, Next.js, TypeScript, and full-stack contracts.",
    buildSearchUrl: (kw) =>
      `https://www.upwork.com/nx/search/jobs/?q=${encodeURIComponent(kw)}&sort=recency`,
  },
  {
    id: "peopleperhour",
    name: "PeoplePerHour",
    apiStatus: "No public unauthenticated API — verified search link",
    description: "UK & global freelance marketplace for fixed-price and hourly web projects.",
    buildSearchUrl: (kw) =>
      `https://www.peopleperhour.com/freelance-jobs?q=${encodeURIComponent(kw)}`,
  },
  {
    id: "guru",
    name: "Guru",
    apiStatus: "No public unauthenticated API — verified search link",
    description: "Freelance platform for web development, UI, and software engineering.",
    buildSearchUrl: (kw) =>
      `https://www.guru.com/d/jobs/q/${encodeURIComponent(kw)}/`,
  },
  {
    id: "contra",
    name: "Contra",
    apiStatus: "No public unauthenticated API — verified search link",
    description: "Commission-free independent network for frontend & product engineers.",
    buildSearchUrl: (kw) =>
      `https://contra.com/search/projects?q=${encodeURIComponent(kw)}`,
  },
  {
    id: "fiverr",
    name: "Fiverr",
    apiStatus: "No public buyer-request API — verified search link",
    description: "Marketplace for React, Next.js, landing pages, and bug-fixing gigs.",
    buildSearchUrl: (kw) =>
      `https://www.fiverr.com/search/gigs?query=${encodeURIComponent(kw)}`,
  },
  {
    id: "toptal",
    name: "Toptal",
    apiStatus: "Vetted talent network (no public job API) — verified portal link",
    description: "Exclusive network for senior React, TypeScript, and frontend engineers.",
    buildSearchUrl: () => `https://www.toptal.com/freelance-jobs/developers/react`,
  },
  {
    id: "wellfound",
    name: "Wellfound (AngelList)",
    apiStatus: "No public unauthenticated API — verified search link",
    description: "Startup remote, contract, and full-time roles worldwide and in India.",
    buildSearchUrl: (kw) =>
      `https://wellfound.com/jobs?q=${encodeURIComponent(kw)}`,
  },
];
