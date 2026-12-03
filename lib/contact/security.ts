const DEFAULT_DEV_SECRET = "cmahusay-portfolio-dev-form-secret-change-in-prod";
const MIN_DWELL_MS = 1500;
const MAX_TOKEN_AGE_MS = 1000 * 60 * 60 * 24; // 24 hours

function bytesToBase64Url(bytes: Uint8Array): string {
  let binary = "";
  for (let i = 0; i < bytes.length; i += 1) {
    binary += String.fromCharCode(bytes[i]!);
  }
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
}

function base64UrlToBytes(input: string): Uint8Array | null {
  try {
    const padded = input.replace(/-/g, "+").replace(/_/g, "/");
    const padLength = (4 - (padded.length % 4)) % 4;
    const binary = atob(padded + "=".repeat(padLength));
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i += 1) {
      bytes[i] = binary.charCodeAt(i);
    }
    return bytes;
  } catch {
    return null;
  }
}

async function getHmacKey(secret: string): Promise<CryptoKey> {
  const keyBytes = new TextEncoder().encode(secret || DEFAULT_DEV_SECRET);
  return crypto.subtle.importKey(
    "raw",
    keyBytes,
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign", "verify"],
  );
}

/**
 * Generates a stateless HMAC-SHA256 signed timestamp token for anti-bot dwell checks.
 */
export async function createFormToken(
  secret: string = process.env.CONTACT_FORM_SECRET || DEFAULT_DEV_SECRET,
  nowMs: number = Date.now(),
): Promise<string> {
  const payload = String(nowMs);
  const key = await getHmacKey(secret);
  const sig = new Uint8Array(
    await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(payload)),
  );
  return `${payload}.${bytesToBase64Url(sig)}`;
}

export type TokenCheckResult =
  | { valid: true }
  | { valid: false; reason: "missing" | "invalid" | "too-fast" | "expired" };

/**
 * Verifies the signed form token using Web Crypto constant-time verification
 * and checks that the submission occurred after a reasonable human dwell time.
 */
export async function verifyFormToken(
  token: string,
  secret: string = process.env.CONTACT_FORM_SECRET || DEFAULT_DEV_SECRET,
  nowMs: number = Date.now(),
): Promise<TokenCheckResult> {
  if (!token) {
    return { valid: false, reason: "missing" };
  }

  const parts = token.split(".");
  if (parts.length !== 2) {
    return { valid: false, reason: "invalid" };
  }

  const [timestampStr, sigB64] = parts;
  if (!timestampStr || !sigB64 || !/^\d+$/.test(timestampStr)) {
    return { valid: false, reason: "invalid" };
  }

  const sigBytes = base64UrlToBytes(sigB64);
  if (!sigBytes) {
    return { valid: false, reason: "invalid" };
  }

  const key = await getHmacKey(secret);
  const signatureBuffer = new ArrayBuffer(sigBytes.byteLength);
  new Uint8Array(signatureBuffer).set(sigBytes);
  const verified = await crypto.subtle.verify(
    "HMAC",
    key,
    signatureBuffer,
    new TextEncoder().encode(timestampStr),
  );

  if (!verified) {
    return { valid: false, reason: "invalid" };
  }

  const issuedAt = Number(timestampStr);
  const elapsed = nowMs - issuedAt;

  if (elapsed < MIN_DWELL_MS) {
    return { valid: false, reason: "too-fast" };
  }

  if (elapsed > MAX_TOKEN_AGE_MS) {
    return { valid: false, reason: "expired" };
  }

  return { valid: true };
}

export async function hashClientIdentifier(value: string): Promise<string> {
  const digest = await crypto.subtle.digest(
    "SHA-256",
    new TextEncoder().encode(value),
  );
  return bytesToBase64Url(new Uint8Array(digest)).slice(0, 16);
}

export interface RateLimitDecision {
  allowed: boolean;
  retryAfterSeconds: number;
}

/**
 * Sliding-window per-isolate rate limiter storing only primitive timestamps.
 */
export function createRateLimiter(options: {
  maxRequests: number;
  windowMs: number;
}) {
  const buckets = new Map<string, number[]>();

  return function check(key: string, nowMs: number = Date.now()): RateLimitDecision {
    const cutoff = nowMs - options.windowMs;
    const recent = (buckets.get(key) ?? []).filter((ts) => ts > cutoff);

    if (recent.length >= options.maxRequests) {
      const oldest = recent[0] ?? nowMs;
      const retryAfterSeconds = Math.max(
        1,
        Math.ceil((oldest + options.windowMs - nowMs) / 1000),
      );
      buckets.set(key, recent);
      return { allowed: false, retryAfterSeconds };
    }

    recent.push(nowMs);
    buckets.set(key, recent);

    // Opportunistic pruning so map never grows unbounded
    if (buckets.size > 500) {
      for (const [entryKey, timestamps] of buckets) {
        if (timestamps.every((ts) => ts <= cutoff)) {
          buckets.delete(entryKey);
        }
      }
    }

    return { allowed: true, retryAfterSeconds: 0 };
  };
}
