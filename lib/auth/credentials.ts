import { getAuthSecret } from "./token";

if (typeof window !== "undefined") {
  throw new Error("lib/auth/credentials must only be used on the server.");
}

const RATE_LIMIT_KEY = "__sunil_login_rate_limit__";
const MAX_FAILED_ATTEMPTS = 5;
const WINDOW_MS = 15 * 60 * 1000; // 15 minutes
const LOCKOUT_MS = 15 * 60 * 1000; // 15 minutes

interface RateLimitEntry {
  failures: number[];
  lockedUntil: number;
}

function getRateLimitStore(): Map<string, RateLimitEntry> {
  const g = globalThis as Record<string, unknown>;
  if (!(g[RATE_LIMIT_KEY] instanceof Map)) {
    g[RATE_LIMIT_KEY] = new Map<string, RateLimitEntry>();
  }
  return g[RATE_LIMIT_KEY] as Map<string, RateLimitEntry>;
}

function pruneRateLimitStore(store: Map<string, RateLimitEntry>, now: number) {
  for (const [key, entry] of store.entries()) {
    const activeFailures = entry.failures.filter((ts) => now - ts < WINDOW_MS);
    if (activeFailures.length === 0 && entry.lockedUntil <= now) {
      store.delete(key);
    } else {
      entry.failures = activeFailures;
    }
  }
}

export function checkLoginRateLimit(clientKey: string): {
  allowed: boolean;
  retryAfterSeconds: number;
} {
  const now = Date.now();
  const store = getRateLimitStore();
  pruneRateLimitStore(store, now);

  const entry = store.get(clientKey);
  if (!entry) {
    return { allowed: true, retryAfterSeconds: 0 };
  }

  if (entry.lockedUntil > now) {
    return {
      allowed: false,
      retryAfterSeconds: Math.max(1, Math.ceil((entry.lockedUntil - now) / 1000)),
    };
  }

  return { allowed: true, retryAfterSeconds: 0 };
}

export function recordFailedLogin(clientKey: string): void {
  const now = Date.now();
  const store = getRateLimitStore();
  const existing = store.get(clientKey) ?? { failures: [], lockedUntil: 0 };
  const recentFailures = existing.failures.filter((ts) => now - ts < WINDOW_MS);
  recentFailures.push(now);

  const lockedUntil =
    recentFailures.length >= MAX_FAILED_ATTEMPTS ? now + LOCKOUT_MS : existing.lockedUntil;

  store.set(clientKey, {
    failures: recentFailures,
    lockedUntil,
  });
}

export function clearLoginRateLimit(clientKey: string): void {
  getRateLimitStore().delete(clientKey);
}

function toUint8Array(input: string): Uint8Array<ArrayBuffer> {
  const encoded = new TextEncoder().encode(input);
  const copy = new Uint8Array(new ArrayBuffer(encoded.byteLength));
  copy.set(encoded);
  return copy;
}

function hexToBytes(hex: string): Uint8Array<ArrayBuffer> | null {
  if (!hex || hex.length % 2 !== 0 || !/^[0-9a-fA-F]+$/.test(hex)) return null;
  const out = new Uint8Array(new ArrayBuffer(hex.length / 2));
  for (let i = 0; i < out.length; i++) {
    out[i] = parseInt(hex.slice(i * 2, i * 2 + 2), 16);
  }
  return out;
}

function constantTimeEqualBytes(a: Uint8Array, b: Uint8Array): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) {
    diff |= a[i] ^ b[i];
  }
  return diff === 0;
}

async function constantTimeEqualStrings(a: string, b: string): Promise<boolean> {
  // Hash both strings to fixed 32-byte digests so comparison never leaks password length.
  const [hashA, hashB] = await Promise.all([
    crypto.subtle.digest("SHA-256", toUint8Array(a)),
    crypto.subtle.digest("SHA-256", toUint8Array(b)),
  ]);
  return constantTimeEqualBytes(new Uint8Array(hashA), new Uint8Array(hashB));
}

async function verifyPbkdf2Hash(password: string, encodedHash: string): Promise<boolean> {
  // Format: pbkdf2-sha256:<iterations>:<saltHex>:<hashHex>
  const parts = encodedHash.split(":");
  if (parts.length !== 4 || parts[0] !== "pbkdf2-sha256") return false;

  const iterations = Number(parts[1]);
  const saltBytes = hexToBytes(parts[2]);
  const expectedHashBytes = hexToBytes(parts[3]);

  if (
    !Number.isInteger(iterations) ||
    iterations < 10000 ||
    !saltBytes ||
    !expectedHashBytes
  ) {
    return false;
  }

  const keyMaterial = await crypto.subtle.importKey(
    "raw",
    toUint8Array(password),
    "PBKDF2",
    false,
    ["deriveBits"]
  );

  const derivedBits = await crypto.subtle.deriveBits(
    {
      name: "PBKDF2",
      salt: saltBytes,
      iterations,
      hash: "SHA-256",
    },
    keyMaterial,
    expectedHashBytes.length * 8
  );

  return constantTimeEqualBytes(new Uint8Array(derivedBits), expectedHashBytes);
}

// Static server-only credentials (never exposed to browser/client components).
// Can be overridden at any time with AUTH_USERNAME, AUTH_EMAIL, AUTH_PASSWORD, or AUTH_PASSWORD_HASH.
const STATIC_AUTH_EMAIL = "sunilsuthar20122@gmail.com";
const STATIC_AUTH_USERNAME = "sunil";
const STATIC_AUTH_PASSWORD = "Sunil@1402";

export function isAuthConfigured(): boolean {
  const configuredUser =
    process.env.AUTH_USERNAME?.trim() || STATIC_AUTH_EMAIL;
  const configuredPass =
    process.env.AUTH_PASSWORD || STATIC_AUTH_PASSWORD;
  const configuredHash = process.env.AUTH_PASSWORD_HASH?.trim();
  const secret = getAuthSecret();
  return Boolean(configuredUser && (configuredPass || configuredHash) && secret);
}

export async function validateLoginCredentials(
  identifierInput: string,
  passwordInput: string
): Promise<{ valid: boolean; username: string | null }> {
  const configuredUser =
    process.env.AUTH_USERNAME?.trim() || STATIC_AUTH_EMAIL;
  const configuredAltEmail =
    process.env.AUTH_EMAIL?.trim() ||
    (process.env.AUTH_USERNAME ? undefined : STATIC_AUTH_USERNAME);
  const configuredPass =
    process.env.AUTH_PASSWORD || STATIC_AUTH_PASSWORD;
  const configuredHash = process.env.AUTH_PASSWORD_HASH?.trim();

  if (!configuredUser || (!configuredPass && !configuredHash) || !getAuthSecret()) {
    return { valid: false, username: null };
  }

  const normalizedInput = identifierInput.trim().toLowerCase();
  const normalizedUser = configuredUser.toLowerCase();
  const normalizedAltEmail = configuredAltEmail?.toLowerCase();

  const userMatchesPrimary = await constantTimeEqualStrings(normalizedInput, normalizedUser);
  const userMatchesAlt = normalizedAltEmail
    ? await constantTimeEqualStrings(normalizedInput, normalizedAltEmail)
    : false;
  const usernameOk = userMatchesPrimary || userMatchesAlt;

  // Always verify password regardless of username result to avoid timing side-channels.
  let passwordOk = false;
  if (configuredHash) {
    passwordOk = await verifyPbkdf2Hash(passwordInput, configuredHash);
  } else if (configuredPass) {
    passwordOk = await constantTimeEqualStrings(passwordInput, configuredPass);
  }

  if (usernameOk && passwordOk) {
    return { valid: true, username: configuredUser };
  }

  return { valid: false, username: null };
}
