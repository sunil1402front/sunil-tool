import { NextRequest, NextResponse } from "next/server";
import {
  AUTH_ROUTE_HEADER,
  SESSION_COOKIE_NAME,
  verifySessionToken,
} from "@/lib/auth/token";

export async function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;

  // Strip any client-supplied internal header to prevent spoofing.
  const requestHeaders = new Headers(request.headers);
  requestHeaders.delete(AUTH_ROUTE_HEADER);

  // Auth and cron refresh endpoints manage their own authorization directly.
  if (pathname.startsWith("/api/auth/") || pathname === "/api/cron/refresh") {
    return NextResponse.next({
      request: { headers: requestHeaders },
    });
  }

  const token = request.cookies.get(SESSION_COOKIE_NAME)?.value;
  const session = await verifySessionToken(token);

  // Reject unauthenticated requests to any private API route.
  if (pathname.startsWith("/api/")) {
    if (!session) {
      return NextResponse.json(
        { error: "Unauthorized" },
        {
          status: 401,
          headers: { "Cache-Control": "no-store" },
        }
      );
    }
    return NextResponse.next({
      request: { headers: requestHeaders },
    });
  }

  // Handle login route.
  if (pathname === "/login") {
    if (session) {
      return NextResponse.redirect(new URL("/", request.url));
    }
    requestHeaders.set(AUTH_ROUTE_HEADER, "login");
    return NextResponse.next({
      request: { headers: requestHeaders },
    });
  }

  // Protect all dashboard, job, resume, and settings routes.
  if (!session) {
    const loginUrl = new URL("/login", request.url);
    const fullTarget = `${pathname}${search}`;
    if (fullTarget !== "/" && pathname !== "/sitemap.xml") {
      loginUrl.searchParams.set("next", fullTarget);
    }
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next({
    request: { headers: requestHeaders },
  });
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon\\.ico|icon\\.svg|file\\.svg|globe\\.svg|next\\.svg|vercel\\.svg|window\\.svg).*)",
  ],
};
