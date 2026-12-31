import { NextRequest, NextResponse } from "next/server";
import { requireApiSession } from "@/lib/auth/server";
import {
  classifyFreelanceCategory,
  isDirectFreelanceOrContract,
  matchesDeveloperCategory,
} from "@/lib/adapters/helpers";
import {
  EXTERNAL_FREELANCE_PLATFORMS,
  fetchFreelancerProjects,
} from "@/lib/adapters/freelancer";
import { syncAllJobs } from "@/lib/jobs-sync";
import { DeveloperCategory, FreelanceCategory, FreelanceProject } from "@/types/job";

const CATEGORY_ORDER: Record<FreelanceCategory, number> = {
  "Company Contract": 1,
  "Direct Client Project": 2,
  "Agency Project": 3,
  "Freelance Marketplace": 4,
};

function extractDurationFromText(text: string): string | null {
  const match = text.match(
    /\b(\d+\s*(?:-|to|–)?\s*\d*\s*(?:weeks?|months?|days?))\b/i
  );
  return match ? match[1] : null;
}

export async function GET(req: NextRequest) {
  const unauthorized = await requireApiSession();
  if (unauthorized) return unauthorized;

  const q = req.nextUrl.searchParams.get("q") || "";
  const category = req.nextUrl.searchParams.get("category") || "all";
  const tech = req.nextUrl.searchParams.get("tech") || "all";
  const budgetType = req.nextUrl.searchParams.get("budgetType") || "all";
  const minBudget = Number(req.nextUrl.searchParams.get("minBudget") || "0");
  const includeMarketplace =
    req.nextUrl.searchParams.get("includeMarketplace") === "true" ||
    category === "Freelance Marketplace";

  try {
    const { jobs, lastSyncedAt } = await syncAllJobs();

    // 1. Direct Company Contracts, Agency Projects & Direct Client Projects from live APIs & ATS
    const contractAndFreelanceJobs = jobs.filter(isDirectFreelanceOrContract);

    let projects: FreelanceProject[] = contractAndFreelanceJobs.map((j) => {
      const cat = j.freelanceCategory || classifyFreelanceCategory(j);
      return {
        id: j.id,
        title: j.title,
        clientName: j.company,
        company: j.company,
        category: cat,
        budgetMin: j.salaryMin,
        budgetMax: j.salaryMax,
        currency: j.currency,
        budgetType:
          j.salaryMin != null || j.salaryMax != null ? "Contract" : "Not disclosed",
        skills: j.skills,
        description: j.description,
        country: j.country,
        location: j.location,
        workMode: j.workMode,
        postedAt: j.postedAt,
        source: j.source,
        sourceUrl: j.sourceUrl,
        projectUrl: `/jobs/${encodeURIComponent(j.id)}`,
        applyUrl: j.applyUrl,
        duration: j.projectDuration || extractDurationFromText(j.description),
        experienceLevel: j.experience,
        bidCount: null,
        isMarketplace: cat === "Freelance Marketplace",
        lastCheckedAt: j.lastCheckedAt || j.lastVerifiedAt,
      };
    });

    // 2. Freelance Marketplaces (Freelancer.com / Upwork / Fiverr) are HIDDEN by default
    if (includeMarketplace) {
      try {
        const marketplaceQuery = q.trim() || "react nextjs frontend php laravel";
        const rawMarketplace = await fetchFreelancerProjects(marketplaceQuery);
        const labeledMarketplace: FreelanceProject[] = rawMarketplace.map((p) => ({
          ...p,
          company: p.clientName || "Freelancer.com Client",
          category: "Freelance Marketplace",
          isMarketplace: true,
          lastCheckedAt: new Date().toISOString(),
        }));
        projects = [...projects, ...labeledMarketplace];
      } catch {
        // Keep non-marketplace results even if marketplace API fails
      }
    }

    // Apply filters
    if (category !== "all") {
      projects = projects.filter((p) => p.category === category);
    } else if (!includeMarketplace) {
      projects = projects.filter((p) => p.category !== "Freelance Marketplace");
    }

    if (tech !== "all") {
      const catKey = tech.toLowerCase() as DeveloperCategory;
      projects = projects.filter((p) =>
        matchesDeveloperCategory(
          {
            id: p.id,
            title: p.title,
            company: p.company || p.clientName || "",
            location: p.location || p.country,
            country: p.country,
            state: "",
            city: "",
            jobType: "Contract",
            workMode: p.workMode || "Remote",
            experience: p.experienceLevel || "Not disclosed",
            salaryMin: p.budgetMin,
            salaryMax: p.budgetMax,
            currency: p.currency,
            description: p.description,
            skills: p.skills,
            postedAt: p.postedAt,
            source: p.source,
            sourceUrl: p.sourceUrl || p.projectUrl,
            applyUrl: p.applyUrl,
            isRemote: p.workMode === "Remote",
            isVerified: true,
          },
          catKey
        )
      );
    }

    if (q.trim()) {
      const terms = q
        .toLowerCase()
        .split(/\s+/)
        .filter((t) => t.length > 1);
      projects = projects.filter((p) => {
        const hay = `${p.title} ${p.company || ""} ${p.skills.join(" ")} ${p.description.slice(0, 500)}`.toLowerCase();
        return terms.every((t) => hay.includes(t));
      });
    }

    if (budgetType !== "all") {
      projects = projects.filter(
        (p) => p.budgetType.toLowerCase() === budgetType.toLowerCase()
      );
    }

    if (minBudget > 0) {
      projects = projects.filter(
        (p) => (p.budgetMax ?? p.budgetMin ?? 0) >= minBudget
      );
    }

    // Sort by source priority (Company Contract > Direct Client > Agency > Marketplace) then recency
    projects.sort((a, b) => {
      const catDiff = CATEGORY_ORDER[a.category] - CATEGORY_ORDER[b.category];
      if (catDiff !== 0) return catDiff;
      return new Date(b.postedAt).getTime() - new Date(a.postedAt).getTime();
    });

    const directPortals = [
      {
        id: "wellfound-contract",
        name: "Wellfound (Startup Contracts)",
        description: "Direct startup contract and freelance engineering opportunities.",
        searchUrl: `https://wellfound.com/jobs?q=${encodeURIComponent(
          q.trim() || "React Next.js Contract"
        )}`,
      },
      {
        id: "contra",
        name: "Contra (Commission-Free)",
        description: "Independent contract projects directly from product companies.",
        searchUrl: `https://contra.com/search/projects?q=${encodeURIComponent(
          q.trim() || "React Next.js Frontend"
        )}`,
      },
      {
        id: "linkedin-contract",
        name: "LinkedIn Contract & Freelance",
        description: "Company contract and agency project openings on LinkedIn.",
        searchUrl: `https://www.linkedin.com/jobs/search/?keywords=${encodeURIComponent(
          q.trim() || "React Next.js Laravel"
        )}&f_JT=C`,
      },
    ];

    const marketplacePortals = includeMarketplace
      ? EXTERNAL_FREELANCE_PLATFORMS.filter((p) => p.id !== "wellfound" && p.id !== "contra").map(
          (p) => ({
            id: p.id,
            name: p.name,
            apiStatus: p.apiStatus,
            description: p.description,
            searchUrl: p.buildSearchUrl(q.trim() || "react nextjs frontend"),
          })
        )
      : [];

    return NextResponse.json({
      projects,
      total: projects.length,
      lastSyncedAt,
      includeMarketplace,
      directPortals,
      marketplacePortals,
    });
  } catch (err) {
    return NextResponse.json(
      {
        projects: [],
        total: 0,
        lastSyncedAt: new Date().toISOString(),
        includeMarketplace,
        directPortals: [],
        marketplacePortals: [],
        error: err instanceof Error ? err.message : "Failed to fetch freelance projects",
      },
      { status: 200 }
    );
  }
}
