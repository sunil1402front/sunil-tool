import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "@/lib/auth/server";
import { computeDashboardStats, syncAllJobs } from "@/lib/jobs-sync";

async function authorizeRefresh(req: NextRequest): Promise<boolean> {
  const cronSecret = process.env.CRON_SECRET;
  const authHeader = req.headers.get("authorization");
  if (cronSecret && authHeader === `Bearer ${cronSecret}`) {
    return true;
  }
  const session = await getServerSession();
  return Boolean(session);
}

export async function GET(req: NextRequest) {
  if (!(await authorizeRefresh(req))) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { jobs, sources, lastSyncedAt } = await syncAllJobs(true);
  return NextResponse.json({
    ok: true,
    refreshedAt: lastSyncedAt,
    stats: computeDashboardStats(jobs),
    sources: sources.map((s) => ({
      id: s.id,
      name: s.name,
      status: s.status,
      jobCount: s.jobCount,
    })),
  });
}

export async function POST(req: NextRequest) {
  return GET(req);
}
