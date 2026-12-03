export interface Env {
  CSRF_SECRET?: string;
  BLOCKED_IPS?: string;
  RESEND_API_KEY?: string;
  RESEND_FROM_EMAIL?: string;
  RESEND_FROM_NAME?: string;
  BREVO_API_KEY?: string;
  ADMIN_EMAILS?: string;
  ADMIN_EMAIL?: string;
  ADMIN_NAME?: string;
}

export interface PagesContext {
  request: Request;
  env: Env;
}

export const HONEYPOT_FIELDS = [
  "website",
  "honeypot",
  "company_tax_id",
  "website_url",
  "company_name",
] as const;

const CSRF_TTL_MS = 3600 * 1000;
const MAX_SUBMISSIONS_PER_HOUR = 20;
const MAX_SUBMISSIONS_PER_DAY = 100;
const HOUR_MS = 3600 * 1000;
const DAY_MS = 86400 * 1000;

interface RateEntry {
  hourlyCount: number;
  dailyCount: number;
  hourlyReset: number;
  dailyReset: number;
  lastSeen: number;
}

const rateLimitStore = new Map<string, RateEntry>();

function toHex(buffer: ArrayBuffer): string {
  return Array.from(new Uint8Array(buffer))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

async function hmacSign(payload: string, secret: string): Promise<string> {
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey(
    "raw",
    enc.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );
  const sig = await crypto.subtle.sign("HMAC", key, enc.encode(payload));
  return toHex(sig);
}

function timingSafeEqualStr(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) {
    diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return diff === 0;
}

export async function createCsrfToken(secret: string): Promise<string> {
  const bytes = new Uint8Array(16);
  crypto.getRandomValues(bytes);
  const nonce = toHex(bytes.buffer);
  const timestamp = Date.now().toString();
  const payload = `${nonce}.${timestamp}`;
  const sig = await hmacSign(payload, secret);
  return `${payload}.${sig}`;
}

export function getCsrfSecret(env: Env, request: Request): string | null {
  const configured = env.CSRF_SECRET?.trim();
  if (configured) return configured;

  const hostname = new URL(request.url).hostname;
  if (hostname === "localhost" || hostname === "127.0.0.1") {
    return "openit-dev-csrf-secret";
  }
  return null;
}

export async function verifyCsrfToken(
  token: string | undefined | null,
  secret: string
): Promise<boolean> {
  if (!token || typeof token !== "string") return false;
  const parts = token.split(".");
  if (parts.length !== 3) return false;
  const [nonce, timestampStr, sig] = parts;
  if (!nonce || !timestampStr || !sig) return false;

  const timestamp = Number(timestampStr);
  if (!Number.isFinite(timestamp) || Date.now() - timestamp > CSRF_TTL_MS) {
    return false;
  }

  const expectedSig = await hmacSign(`${nonce}.${timestampStr}`, secret);
  return timingSafeEqualStr(sig, expectedSig);
}

export function getCookie(cookieHeader: string | null, name: string): string | null {
  if (!cookieHeader) return null;
  for (const part of cookieHeader.split(";")) {
    const [k, ...rest] = part.trim().split("=");
    if (k === name) return decodeURIComponent(rest.join("="));
  }
  return null;
}

export function getClientIp(headers: Headers): string {
  return (
    headers.get("cf-connecting-ip")?.trim() ||
    headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    headers.get("x-real-ip")?.trim() ||
    "127.0.0.1"
  );
}

export function isIpBlocked(ip: string, blockedCsv?: string): boolean {
  if (!blockedCsv) return false;
  return blockedCsv
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean)
    .includes(ip);
}

export function checkRateLimit(ip: string): { allowed: boolean; reason?: string } {
  const now = Date.now();
  for (const [key, entry] of rateLimitStore.entries()) {
    if (now - entry.lastSeen > DAY_MS) {
      rateLimitStore.delete(key);
    }
  }

  let entry = rateLimitStore.get(ip);
  if (!entry) {
    entry = {
      hourlyCount: 0,
      dailyCount: 0,
      hourlyReset: now + HOUR_MS,
      dailyReset: now + DAY_MS,
      lastSeen: now,
    };
    rateLimitStore.set(ip, entry);
  }

  if (now > entry.hourlyReset) {
    entry.hourlyCount = 0;
    entry.hourlyReset = now + HOUR_MS;
  }
  if (now > entry.dailyReset) {
    entry.dailyCount = 0;
    entry.dailyReset = now + DAY_MS;
  }

  if (entry.hourlyCount >= MAX_SUBMISSIONS_PER_HOUR) {
    return {
      allowed: false,
      reason: "Hourly submission limit exceeded. Please try again later.",
    };
  }
  if (entry.dailyCount >= MAX_SUBMISSIONS_PER_DAY) {
    return {
      allowed: false,
      reason: "Daily submission limit exceeded. Please try again tomorrow.",
    };
  }

  entry.hourlyCount += 1;
  entry.dailyCount += 1;
  entry.lastSeen = now;
  return { allowed: true };
}

export function sanitizeText(value: unknown): string {
  if (typeof value !== "string") return "";
  return value.replace(/\0/g, "").trim();
}

export function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export function hasSuspiciousPatterns(values: string[]): boolean {
  const patterns = [
    /<script[^>]*>.*?<\/script>/i,
    /javascript:/i,
    /on\w+\s*=/i,
    /<iframe[^>]*>.*?<\/iframe>/i,
    /<object[^>]*>.*?<\/object>/i,
    /<embed[^>]*>.*?<\/embed>/i,
  ];
  return values.some((val) => patterns.some((p) => p.test(val)));
}

export function logSecurityEvent(
  event: string,
  ip: string,
  details: Record<string, unknown> = {}
): void {
  const entry = {
    timestamp: new Date().toISOString(),
    event,
    ip,
    ...details,
  };
  if (event === "successful_submission") {
    console.info("[SECURITY]", JSON.stringify(entry));
  } else {
    console.warn("[SECURITY]", JSON.stringify(entry));
  }
}
