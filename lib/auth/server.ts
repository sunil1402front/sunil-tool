import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";
import {
  getSessionTtlSeconds,
  revokeTokenId,
  SESSION_COOKIE_NAME,
  SessionPayload,
  verifySessionToken,
} from "./token";

export function shouldUseSecureCookie(req: NextRequest): boolean {
  const forwardedProto = req.headers.get("x-forwarded-proto");
  const protocol = forwardedProto ?? req.nextUrl.protocol.replace(":", "");
  if (protocol === "https") return true;

  const hostHeader = req.headers.get("host") ?? req.nextUrl.host ?? "";
  const hostname = hostHeader.split(":")[0].toLowerCase();
  if (hostname === "localhost" || hostname === "127.0.0.1" || hostname === "::1") {
    return false;
  }

  return process.env.NODE_ENV === "production";
}

export async function getServerSession(): Promise<SessionPayload | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  return verifySessionToken(token);
}

export async function requireApiSession(): Promise<NextResponse | null> {
  const session = await getServerSession();
  if (!session) {
    return NextResponse.json(
      { error: "Unauthorized" },
      {
        status: 401,
        headers: {
          "Cache-Control": "no-store",
        },
      }
    );
  }
  return null;
}

export function setSessionCookie(
  res: NextResponse,
  token: string,
  req: NextRequest
): void {
  res.cookies.set(SESSION_COOKIE_NAME, token, {
    httpOnly: true,
    secure: shouldUseSecureCookie(req),
    sameSite: "lax",
    path: "/",
    maxAge: getSessionTtlSeconds(),
  });
}

export function clearSessionCookie(res: NextResponse, req: NextRequest): void {
  res.cookies.set(SESSION_COOKIE_NAME, "", {
    httpOnly: true,
    secure: shouldUseSecureCookie(req),
    sameSite: "lax",
    path: "/",
    maxAge: 0,
    expires: new Date(0),
  });
}

export async function revokeCurrentSession(): Promise<void> {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  if (!token) return;
  const payload = await verifySessionToken(token);
  if (payload) {
    revokeTokenId(payload.jti, payload.exp);
  }
}

export function getClientIp(req: NextRequest): string {
  const cfIp = req.headers.get("cf-connecting-ip")?.trim();
  if (cfIp) return cfIp;

  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first;
  }

  const realIp = req.headers.get("x-real-ip")?.trim();
  if (realIp) return realIp;

  return "local";
}
