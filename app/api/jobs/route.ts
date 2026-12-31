import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { requireApiSession } from "@/lib/auth/server";
import {
  classifyOpportunityType,
  matchesDeveloperCategory,
} from "@/lib/adapters/helpers";
import { computeDashboardStats, syncAllJobs } from "@/lib/jobs-sync";
import {
  parseSearchQuery,
  scoreGujaratFirstRelevance,
  scoreOpportunityPriority,
} from "@/lib/job-sources/search/query-engine";
import {
  matchesCityFilter,
  matchesStateFilter,
} from "@/lib/job-sources/search/location-matcher";
import { DeveloperCategory, UnifiedJob } from "@/types/job";

const querySchema = z.object({
  q: z.string().optional(),
  keywords: z.string().optional(),
  category: z
    .enum(["all", "react", "frontend", "nextjs", "web", "php", "laravel", "fullstack"])
    .optional(),
  opportunityType: z.enum(["all", "freelance", "remote", "onsite"]).optional(),
  tech: z.string().optional(),
  country: z.string().optional(),
  state: z.string().optional(),
  city: z.string().optional(),
  workMode: z.string().optional(),
  jobType: z.string().optional(),
  experience: z.string().optional(),
  company: z.string().optional(),
  source: z.string().optional(),
  currency: z.string().optional(),
  salaryMin: z.coerce.number().optional(),
  salaryRange: z.enum(["all", "disclosed", "entry", "mid", "senior"]).optional(),
  datePosted: z.enum(["all", "24h", "7d", "30d"]).optional(),
  remoteOnly: z.string().optional(),
  onsiteOnly: z.string().optional(),
  indiaEligibleOnly: z.string().optional(),
  worldwideRemote: z.string().optional(),
  directCompany: z.string().optional(),
  sort: z
    .enum(["priority", "latest", "oldest", "salary_high", "salary_low", "relevant"])
    .optional(),
  page: z.coerce.number().min(1).default(1),
  limit: z.coerce.number().min(1).max(100).default(24),
});

function matchesDateFilter(postedAt: string, filter?: string): boolean {
  if (!filter || filter === "all") return true;
  const ts = new Date(postedAt).getTime();
  if (Number.isNaN(ts)) return true;
  const now = Date.now();
  if (filter === "24h") return now - ts <= 24 * 60 * 60 * 1000;
  if (filter === "7d") return now - ts <= 7 * 24 * 60 * 60 * 1000;
  if (filter === "30d") return now - ts <= 30 * 24 * 60 * 60 * 1000;
  return true;
}

function matchesSalaryRange(job: UnifiedJob, range?: string): boolean {
  if (!range || range === "all") return true;
  if (range === "disclosed") return job.salaryMin != null || job.salaryMax != null;
  const val = job.salaryMax ?? job.salaryMin;
  if (val == null) return false;
  if (job.currency === "INR") {
    if (range === "entry") return val <= 600000;
    if (range === "mid") return val > 600000 && val <= 1500000;
    if (range === "senior") return val > 1500000;
  } else {
    if (range === "entry") return val <= 60000;
    if (range === "mid") return val > 60000 && val <= 120000;
    if (range === "senior") return val > 120000;
  }
  return true;
}

export async function GET(req: NextRequest) {
  const unauthorized = await requireApiSession();
  if (unauthorized) return unauthorized;

  try {
    const rawParams = Object.fromEntries(req.nextUrl.searchParams.entries());
    const parsed = querySchema.safeParse(rawParams);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid query parameters", details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const params = parsed.data;
    const { jobs, sources, lastSyncedAt } = await syncAllJobs();

    // Never show expired or unverified listings as active jobs
    let filtered = jobs.filter(
      (j) => j.status !== "expired" && j.status !== "unverified"
    );
    const scoreMap = new Map<string, number>();

    if (params.opportunityType && params.opportunityType !== "all") {
      filtered = filtered.filter(
        (j) =>
          (j.opportunityType || classifyOpportunityType(j)) ===
          params.opportunityType
      );
    }

    if (params.category && params.category !== "all") {
      const cat = params.category as DeveloperCategory;
      filtered = filtered.filter((j) => matchesDeveloperCategory(j, cat));
    }

    if (params.q) {
      const parsedQuery = parseSearchQuery(params.q);
      const scored: UnifiedJob[] = [];
      for (const j of filtered) {
        const s = scoreGujaratFirstRelevance(j, parsedQuery);
        if (s >= 0) {
          scoreMap.set(j.id, s);
          scored.push(j);
        }
      }
      filtered = scored;
    }

    if (params.keywords) {
      const kwList = params.keywords
        .split(",")
        .map((k) => k.trim().toLowerCase())
        .filter(Boolean);
      if (kwList.length > 0) {
        filtered = filtered.filter((j) => {
          const hay = `${j.title} ${j.skills.join(" ")} ${j.description.slice(0, 400)}`.toLowerCase();
          return kwList.some((kw) => hay.includes(kw));
        });
      }
    }

    if (params.tech) {
      const t = params.tech.toLowerCase();
      filtered = filtered.filter(
        (j) =>
          j.skills.some((s) => s.toLowerCase().includes(t)) ||
          j.title.toLowerCase().includes(t)
      );
    }

    if (params.country && params.country !== "all") {
      const c = params.country.toLowerCase();
      filtered = filtered.filter(
        (j) =>
          j.country.toLowerCase() === c ||
          j.location.toLowerCase().includes(c)
      );
    }

    if (params.state && params.state !== "all") {
      filtered = filtered.filter((j) => matchesStateFilter(j, params.state!));
    }

    if (params.city && params.city !== "all") {
      filtered = filtered.filter((j) => matchesCityFilter(j, params.city!));
    }

    if (params.workMode && params.workMode !== "all") {
      filtered = filtered.filter(
        (j) => j.workMode.toLowerCase() === params.workMode!.toLowerCase()
      );
    }

    if (params.jobType && params.jobType !== "all") {
      filtered = filtered.filter(
        (j) => j.jobType.toLowerCase() === params.jobType!.toLowerCase()
      );
    }

    if (params.experience && params.experience !== "all") {
      const exp = params.experience.toLowerCase();
      filtered = filtered.filter((j) =>
        j.experience.toLowerCase().includes(exp)
      );
    }

    if (params.company) {
      const comp = params.company.toLowerCase();
      filtered = filtered.filter((j) =>
        j.company.toLowerCase().includes(comp)
      );
    }

    if (params.source && params.source !== "all") {
      const src = params.source.toLowerCase();
      filtered = filtered.filter(
        (j) =>
          j.source.toLowerCase().includes(src) ||
          (j.sourcesList || []).some((ref) => ref.name.toLowerCase().includes(src))
      );
    }

    if (params.currency && params.currency !== "all") {
      filtered = filtered.filter(
        (j) => j.currency.toUpperCase() === params.currency!.toUpperCase()
      );
    }

    if (params.salaryMin != null && params.salaryMin > 0) {
      filtered = filtered.filter(
        (j) => (j.salaryMax ?? j.salaryMin ?? 0) >= params.salaryMin!
      );
    }

    if (params.salaryRange && params.salaryRange !== "all") {
      filtered = filtered.filter((j) => matchesSalaryRange(j, params.salaryRange));
    }

    if (params.datePosted && params.datePosted !== "all") {
      filtered = filtered.filter((j) =>
        matchesDateFilter(j.postedAt, params.datePosted)
      );
    }

    if (params.remoteOnly === "true") {
      filtered = filtered.filter(
        (j) =>
          (j.isRemote || j.workMode === "Remote") &&
          (j.opportunityType || classifyOpportunityType(j)) !== "freelance"
      );
    }

    if (params.onsiteOnly === "true") {
      filtered = filtered.filter(
        (j) => !j.isRemote && (j.workMode === "On-site" || j.workMode === "Hybrid")
      );
    }

    if (params.indiaEligibleOnly === "true" || params.worldwideRemote === "true") {
      filtered = filtered.filter((j) => Boolean(j.indiaEligibleRemote));
    }

    if (params.directCompany === "true") {
      filtered = filtered.filter((j) => Boolean(j.isDirectCompany));
    }

    const sort = params.sort || "priority";
    const sorters: Record<string, (a: UnifiedJob, b: UnifiedJob) => number> = {
      priority: (a, b) => {
        const diff = scoreOpportunityPriority(b) - scoreOpportunityPriority(a);
        if (diff !== 0) return diff;
        return new Date(b.postedAt).getTime() - new Date(a.postedAt).getTime();
      },
      latest: (a, b) =>
        new Date(b.postedAt).getTime() - new Date(a.postedAt).getTime(),
      oldest: (a, b) =>
        new Date(a.postedAt).getTime() - new Date(b.postedAt).getTime(),
      salary_high: (a, b) =>
        (b.salaryMax ?? b.salaryMin ?? -1) - (a.salaryMax ?? a.salaryMin ?? -1),
      salary_low: (a, b) =>
        (a.salaryMin ?? a.salaryMax ?? Number.MAX_SAFE_INTEGER) -
        (b.salaryMin ?? b.salaryMax ?? Number.MAX_SAFE_INTEGER),
      relevant: (a, b) => {
        const sa = scoreMap.get(a.id) ?? 0;
        const sb = scoreMap.get(b.id) ?? 0;
        if (sb !== sa) return sb - sa;
        const pa = scoreOpportunityPriority(a);
        const pb = scoreOpportunityPriority(b);
        if (pb !== pa) return pb - pa;
        return new Date(b.postedAt).getTime() - new Date(a.postedAt).getTime();
      },
    };
    filtered.sort(sorters[sort]);

    const total = filtered.length;
    const totalPages = Math.max(1, Math.ceil(total / params.limit));
    const offset = (params.page - 1) * params.limit;
    const items = filtered.slice(offset, offset + params.limit);

    return NextResponse.json({
      jobs: items,
      total,
      page: params.page,
      limit: params.limit,
      totalPages,
      lastSyncedAt,
      sources,
      stats: computeDashboardStats(jobs),
    });
  } catch (err) {
    return NextResponse.json(
      {
        error: "Failed to fetch jobs",
        message: err instanceof Error ? err.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}
