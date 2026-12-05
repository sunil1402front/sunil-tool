import { NextRequest, NextResponse } from "next/server";
import { runDiscoveryAudit } from "@/lib/job-sources/sync/discovery-audit";

export async function GET(req: NextRequest) {
  const q = req.nextUrl.searchParams.get("q") || "";
  const state = req.nextUrl.searchParams.get("state") || "";
  const city = req.nextUrl.searchParams.get("city") || "";

  const audit = await runDiscoveryAudit({
    query: q,
    state,
    city,
  });

  return NextResponse.json(audit);
}
