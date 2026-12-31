import { NextRequest, NextResponse } from "next/server";
import { requireApiSession } from "@/lib/auth/server";
import { isValidHttpUrl } from "@/lib/job-sources/normalizers/job-normalizer";

export async function POST(req: NextRequest) {
  const unauthorized = await requireApiSession();
  if (unauthorized) return unauthorized;

  try {
    const body = (await req.json()) as { url?: string };
    const url = body.url?.trim() || "";
    if (!isValidHttpUrl(url)) {
      return NextResponse.json({
        valid: false,
        status: null,
        checkedAt: new Date().toISOString(),
        reason: "Invalid URL format",
      });
    }

    const res = await fetch(url, {
      method: "HEAD",
      redirect: "follow",
      headers: { "User-Agent": "DevJobsFinder/1.0" },
      signal: AbortSignal.timeout(5000),
    });

    const reachable = res.status < 400 || res.status === 403 || res.status === 405;
    return NextResponse.json({
      valid: reachable,
      status: res.status,
      checkedAt: new Date().toISOString(),
    });
  } catch (err) {
    return NextResponse.json({
      valid: false,
      status: null,
      checkedAt: new Date().toISOString(),
      reason: err instanceof Error ? err.message : "Network check failed",
    });
  }
}
