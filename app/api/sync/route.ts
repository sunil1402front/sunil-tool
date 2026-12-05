import { NextRequest, NextResponse } from "next/server";
import {
  computeDashboardStats,
  getSyncLogs,
  setSourceEnabled,
  syncAllJobs,
  testSourceConnection,
} from "@/lib/jobs-sync";
import { ATS_PROVIDERS_REGISTRY } from "@/lib/job-sources/ats/providers-registry";

export async function GET() {
  const { jobs, sources, lastSyncedAt } = await syncAllJobs(false);
  return NextResponse.json({
    lastSyncedAt,
    sources,
    logs: getSyncLogs(),
    atsProviders: ATS_PROVIDERS_REGISTRY,
    stats: computeDashboardStats(jobs),
  });
}

export async function POST(req: NextRequest) {
  let body: { action?: string; sourceId?: string; enabled?: boolean } = {};
  try {
    body = await req.json();
  } catch {
    body = { action: "sync_all" };
  }

  if (body.action === "toggle" && body.sourceId && typeof body.enabled === "boolean") {
    setSourceEnabled(body.sourceId, body.enabled);
    const { jobs, sources, lastSyncedAt } = await syncAllJobs(true);
    return NextResponse.json({
      toggled: body.sourceId,
      lastSyncedAt,
      sources,
      logs: getSyncLogs(),
      stats: computeDashboardStats(jobs),
    });
  }

  if (body.action === "test" && body.sourceId) {
    const result = await testSourceConnection(body.sourceId);
    return NextResponse.json({
      tested: result,
      logs: getSyncLogs(),
    });
  }

  const { jobs, sources, lastSyncedAt } = await syncAllJobs(true);
  return NextResponse.json({
    refreshed: true,
    lastSyncedAt,
    sources,
    logs: getSyncLogs(),
    stats: computeDashboardStats(jobs),
  });
}
