import { NextRequest, NextResponse } from "next/server";
import { requireApiSession } from "@/lib/auth/server";
import {
  EXTERNAL_FREELANCE_PLATFORMS,
  fetchFreelancerProjects,
} from "@/lib/adapters/freelancer";

export async function GET(req: NextRequest) {
  const unauthorized = await requireApiSession();
  if (unauthorized) return unauthorized;
  const q = req.nextUrl.searchParams.get("q") || "react nextjs frontend typescript";
  const budgetType = req.nextUrl.searchParams.get("budgetType") || "all";
  const minBudget = Number(req.nextUrl.searchParams.get("minBudget") || "0");

  try {
    let projects = await fetchFreelancerProjects(q);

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

    return NextResponse.json({
      projects,
      total: projects.length,
      lastSyncedAt: new Date().toISOString(),
      externalPlatforms: EXTERNAL_FREELANCE_PLATFORMS.map((p) => ({
        id: p.id,
        name: p.name,
        apiStatus: p.apiStatus,
        description: p.description,
        searchUrl: p.buildSearchUrl(q),
      })),
    });
  } catch (err) {
    return NextResponse.json(
      {
        projects: [],
        total: 0,
        lastSyncedAt: new Date().toISOString(),
        error: err instanceof Error ? err.message : "Failed to fetch Freelancer.com projects",
        externalPlatforms: EXTERNAL_FREELANCE_PLATFORMS.map((p) => ({
          id: p.id,
          name: p.name,
          apiStatus: p.apiStatus,
          description: p.description,
          searchUrl: p.buildSearchUrl(q),
        })),
      },
      { status: 200 }
    );
  }
}
