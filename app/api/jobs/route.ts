import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { requireApiSession } from "@/lib/auth/server";
import { computeDashboardStats, syncAllJobs } from "@/lib/jobs-sync";
import {
  parseSearchQuery,
  scoreGujaratFirstRelevance,
} from "@/lib/job-sources/search/query-engine";
import {
  matchesCityFilter,
  matchesStateFilter,
} from "@/lib/job-sources/search/location-matcher";
import { UnifiedJob } from "@/types/job";

const querySchema = z.object({
  q: z.string().optional(),
  keywords: z.string().optional(), // comma-separated multi-keywords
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
  datePosted: z.enum(["all", "24h", "7d", "30d"]).optional(),
  remoteOnly: z.string().optional(),
  worldwideRemote: z.string().optional(),
  visaSponsorship: z.string().optional(),
  directCompany: z.string().optional(),
  sort: z
    .enum(["latest", "oldest", "salary_high", "salary_low", "relevant"])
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

    // Never show expired jobs as active
    let filtered = jobs.filter((j) => j.status !== "expired");
    const scoreMap = new Map<string, number>();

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
      filtered = filtered.filter((j) => j.source.toLowerCase().includes(src));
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

    if (params.datePosted && params.datePosted !== "all") {
      filtered = filtered.filter((j) =>
        matchesDateFilter(j.postedAt, params.datePosted)
      );
    }

    if (params.remoteOnly === "true") {
      filtered = filtered.filter((j) => j.isRemote || j.workMode === "Remote");
    }

    if (params.worldwideRemote === "true") {
      filtered = filtered.filter(
        (j) =>
          j.isRemote &&
          (j.remoteScope === "Worldwide" ||
            j.country === "Worldwide" ||
            j.country === "India")
      );
    }

    if (params.visaSponsorship === "true") {
      filtered = filtered.filter((j) => Boolean(j.visaSponsorship));
    }

    if (params.directCompany === "true") {
      filtered = filtered.filter((j) => Boolean(j.isDirectCompany));
    }

    // Sorting
    const sort = params.sort || "latest";
    const sorters: Record<string, (a: UnifiedJob, b: UnifiedJob) => number> = {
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
        const aDirect = a.isDirectCompany ? 1 : 0;
        const bDirect = b.isDirectCompany ? 1 : 0;
        if (bDirect !== aDirect) return bDirect - aDirect;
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
