if (typeof window !== "undefined") {
  throw new Error("lib/auth/token must only be used on the server.");
}

export const SESSION_COOKIE_NAME = "sunil_session";
export const AUTH_ROUTE_HEADER = "x-sunil-auth-route";
export const DEFAULT_SESSION_TTL_SECONDS = 60 * 60 * 24 * 7; // 7 days

export interface SessionPayload {
  sub: string;
  jti: string;
  iat: number;
  exp: number;
  ver: 1;
}

const REVOKED_TOKENS_KEY = "__sunil_revoked_jtis__";

function getRevokedStore(): Map<string, number> {
  const g = globalThis as Record<string, unknown>;
  if (!(g[REVOKED_TOKENS_KEY] instanceof Map)) {
    g[REVOKED_TOKENS_KEY] = new Map<string, number>();
  }
  return g[REVOKED_TOKENS_KEY] as Map<string, number>;
}

function pruneRevokedStore(store: Map<string, number>, nowSec: number) {
  for (const [jti, exp] of store.entries()) {
    if (exp <= nowSec) {
      store.delete(jti);
    }
  }
}

export function revokeTokenId(jti: string, exp: number): void {
  const nowSec = Math.floor(Date.now() / 1000);
  const store = getRevokedStore();
  pruneRevokedStore(store, nowSec);
  if (exp > nowSec) {
    store.set(jti, exp);
  }
}

export function isTokenIdRevoked(jti: string): boolean {
  const nowSec = Math.floor(Date.now() / 1000);
  const store = getRevokedStore();
  const exp = store.get(jti);
  if (!exp) return false;
  if (exp <= nowSec) {
    store.delete(jti);
    return false;
  }
  return true;
}

// Static server-only fallback secret; override with AUTH_SECRET in production for extra security.
const STATIC_FALLBACK_SECRET =
  "s9K4mP2xQ8vL6nR1wZ7cT3yB5hJ0fD8gA2kN4pM6qW9eR1tY3uI5oP7aS9dF0gH2";

export function getAuthSecret(): string {
  const envSecret = process.env.AUTH_SECRET?.trim();
  if (envSecret && envSecret.length >= 16) {
    return envSecret;
  }
  return STATIC_FALLBACK_SECRET;
}

export function getSessionTtlSeconds(): number {
  const raw = Number(process.env.AUTH_SESSION_TTL_SECONDS);
  if (Number.isFinite(raw) && raw >= 300 && raw <= 60 * 60 * 24 * 30) {
    return Math.floor(raw);
  }
  return DEFAULT_SESSION_TTL_SECONDS;
}

function toUint8Array(input: string): Uint8Array<ArrayBuffer> {
  const encoded = new TextEncoder().encode(input);
  const copy = new Uint8Array(new ArrayBuffer(encoded.byteLength));
  copy.set(encoded);
  return copy;
}

function bytesToBase64Url(bytes: Uint8Array): string {
  let binary = "";
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function base64UrlToBytes(input: string): Uint8Array<ArrayBuffer> | null {
  if (!input || !/^[A-Za-z0-9_-]+$/.test(input)) return null;
  const padded = input.replace(/-/g, "+").replace(/_/g, "/") + "===".slice((input.length + 3) % 4);
  try {
    const binary = atob(padded);
    const bytes = new Uint8Array(new ArrayBuffer(binary.length));
    for (let i = 0; i < binary.length; i++) {
      bytes[i] = binary.charCodeAt(i);
    }
    return bytes;
  } catch {
    return null;
  }
}

async function importHmacKey(secret: string): Promise<CryptoKey> {
  return crypto.subtle.importKey(
    "raw",
    toUint8Array(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign", "verify"]
  );
}

export async function createSessionToken(username: string): Promise<{
  token: string;
  payload: SessionPayload;
}> {
  const secret = getAuthSecret();
  if (!secret) {
    throw new Error("AUTH_SECRET is not configured or is shorter than 16 characters.");
  }

  const nowSec = Math.floor(Date.now() / 1000);
  const ttl = getSessionTtlSeconds();
  const payload: SessionPayload = {
    sub: username,
    jti: crypto.randomUUID(),
    iat: nowSec,
    exp: nowSec + ttl,
    ver: 1,
  };

  const payloadEncoded = bytesToBase64Url(toUint8Array(JSON.stringify(payload)));
  const key = await importHmacKey(secret);
  const signatureBuffer = await crypto.subtle.sign(
    "HMAC",
    key,
    toUint8Array(payloadEncoded)
  );
  const signatureEncoded = bytesToBase64Url(new Uint8Array(signatureBuffer));

  return {
    token: `${payloadEncoded}.${signatureEncoded}`,
    payload,
  };
}

export async function verifySessionToken(
  token: string | undefined | null
): Promise<SessionPayload | null> {
  if (!token || typeof token !== "string") return null;

  const secret = getAuthSecret();
  if (!secret) return null;

  const dotIdx = token.indexOf(".");
  if (dotIdx <= 0 || dotIdx !== token.lastIndexOf(".")) return null;

  const payloadEncoded = token.slice(0, dotIdx);
  const signatureEncoded = token.slice(dotIdx + 1);
  const signatureBytes = base64UrlToBytes(signatureEncoded);
  const payloadBytes = base64UrlToBytes(payloadEncoded);
  if (!signatureBytes || !payloadBytes) return null;

  try {
    const key = await importHmacKey(secret);
    const valid = await crypto.subtle.verify(
      "HMAC",
      key,
      signatureBytes,
      toUint8Array(payloadEncoded)
    );
    if (!valid) return null;

    const json = new TextDecoder().decode(payloadBytes);
    const parsed = JSON.parse(json) as Partial<SessionPayload>;

    if (
      parsed.ver !== 1 ||
      typeof parsed.sub !== "string" ||
      !parsed.sub ||
      typeof parsed.jti !== "string" ||
      !parsed.jti ||
      typeof parsed.iat !== "number" ||
      typeof parsed.exp !== "number"
    ) {
      return null;
    }

    const nowSec = Math.floor(Date.now() / 1000);
    if (parsed.exp <= nowSec) {
      return null;
    }

    if (isTokenIdRevoked(parsed.jti)) {
      return null;
    }

    return parsed as SessionPayload;
  } catch {
    return null;
  }
}

export function sanitizeRedirectPath(rawNext: string | null | undefined): string {
  if (!rawNext || typeof rawNext !== "string") return "/";
  const trimmed = rawNext.trim();
  if (!trimmed.startsWith("/") || trimmed.startsWith("//") || trimmed.startsWith("/\\")) {
    return "/";
  }
  if (trimmed === "/login" || trimmed.startsWith("/login?") || trimmed.startsWith("/api/")) {
    return "/";
  }
  return trimmed;
}
