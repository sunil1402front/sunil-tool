import { NextRequest, NextResponse } from "next/server";
import { clearSessionCookie, revokeCurrentSession } from "@/lib/auth/server";

export async function POST(req: NextRequest) {
  await revokeCurrentSession();

  const res = NextResponse.json(
    { ok: true },
    {
      status: 200,
      headers: { "Cache-Control": "no-store" },
    }
  );
  clearSessionCookie(res, req);
  return res;
}
