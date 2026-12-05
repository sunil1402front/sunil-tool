import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import {
  checkLoginRateLimit,
  clearLoginRateLimit,
  isAuthConfigured,
  recordFailedLogin,
  validateLoginCredentials,
} from "@/lib/auth/credentials";
import { getClientIp, setSessionCookie } from "@/lib/auth/server";
import { createSessionToken, sanitizeRedirectPath } from "@/lib/auth/token";

const loginSchema = z.object({
  identifier: z.string().trim().min(1, "Username or email is required").max(200),
  password: z.string().min(1, "Password is required").max(500),
  next: z.string().optional(),
});

export async function POST(req: NextRequest) {
  const noStoreHeaders = { "Cache-Control": "no-store" };

  if (!isAuthConfigured()) {
    console.error(
      "[auth] Missing required server environment variables: AUTH_USERNAME, AUTH_PASSWORD (or AUTH_PASSWORD_HASH), and AUTH_SECRET (min 16 chars)."
    );
    return NextResponse.json(
      {
        error:
          "Authentication is not configured on the server. Set AUTH_USERNAME, AUTH_PASSWORD, and AUTH_SECRET.",
      },
      { status: 503, headers: noStoreHeaders }
    );
  }

  const clientIp = getClientIp(req);
  const rateLimit = checkLoginRateLimit(clientIp);
  if (!rateLimit.allowed) {
    return NextResponse.json(
      {
        error: "Too many failed login attempts. Please wait and try again.",
        retryAfterSeconds: rateLimit.retryAfterSeconds,
      },
      {
        status: 429,
        headers: {
          ...noStoreHeaders,
          "Retry-After": String(rateLimit.retryAfterSeconds),
        },
      }
    );
  }

  let rawBody: unknown;
  try {
    rawBody = await req.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400, headers: noStoreHeaders }
    );
  }

  const parsed = loginSchema.safeParse(rawBody);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Please enter both your username/email and password." },
      { status: 400, headers: noStoreHeaders }
    );
  }

  const { identifier, password, next } = parsed.data;
  const result = await validateLoginCredentials(identifier, password);

  if (!result.valid || !result.username) {
    recordFailedLogin(clientIp);
    return NextResponse.json(
      { error: "Invalid username/email or password." },
      { status: 401, headers: noStoreHeaders }
    );
  }

  clearLoginRateLimit(clientIp);

  const { token } = await createSessionToken(result.username);
  const redirectTo = sanitizeRedirectPath(next);

  const res = NextResponse.json(
    {
      ok: true,
      user: { username: result.username },
      redirectTo,
    },
    { status: 200, headers: noStoreHeaders }
  );

  setSessionCookie(res, token, req);
  return res;
}
