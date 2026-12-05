import { NextResponse } from "next/server";
import { getServerSession } from "@/lib/auth/server";

export async function GET() {
  const session = await getServerSession();
  const headers = { "Cache-Control": "no-store" };

  if (!session) {
    return NextResponse.json({ authenticated: false }, { status: 200, headers });
  }

  return NextResponse.json(
    {
      authenticated: true,
      user: { username: session.sub },
      expiresAt: new Date(session.exp * 1000).toISOString(),
    },
    { status: 200, headers }
  );
}
