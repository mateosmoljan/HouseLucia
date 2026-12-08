import { createHmac, randomBytes, timingSafeEqual } from "crypto";
import { cookies } from "next/headers";
import bcrypt from "bcryptjs";
import { dbQuery, ensureSchema } from "@/lib/cms/db";

export const SESSION_COOKIE = "hl_host_session";
const MAX_AGE_SECONDS = 60 * 60 * 24 * 14;
const WINDOW_MS = 15 * 60 * 1000;
const MAX_ATTEMPTS = 5;

const memoryAttempts = new Map<string, { count: number; reset: number }>();

export type HostSession = { email: string; exp: number };

export function authConfigured() {
  return Boolean(
    process.env.HOST_EMAIL &&
      process.env.HOST_PASSWORD_HASH &&
      process.env.SESSION_SECRET
  );
}

export function clientIp(request: Request) {
  const forwarded = request.headers.get("x-forwarded-for");
  const ip = forwarded?.split(",")[0]?.trim() || "local";
  return ip.slice(0, 64);
}

export function sameOrigin(request: Request) {
  const origin = request.headers.get("origin");
  const host = request.headers.get("host");
  if (!origin || !host) return false;
  try {
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}

function sign(body: string) {
  const secret = process.env.SESSION_SECRET;
  if (!secret) throw new Error("SESSION_SECRET missing");
  return createHmac("sha256", secret).update(body).digest("base64url");
}

export function createSessionToken(email: string) {
  const body = Buffer.from(
    JSON.stringify({ email, exp: Date.now() + MAX_AGE_SECONDS * 1000 })
  ).toString("base64url");
  return `${body}.${sign(body)}`;
}

export function readSessionToken(token: string | undefined | null): HostSession | null {
  if (!token || !process.env.SESSION_SECRET) return null;
  const [body, signature] = token.split(".");
  if (!body || !signature) return null;
  const expected = sign(body);
  const left = Buffer.from(signature);
  const right = Buffer.from(expected);
  if (left.length !== right.length || !timingSafeEqual(left, right)) return null;
  try {
    const payload = JSON.parse(Buffer.from(body, "base64url").toString("utf8")) as HostSession;
    if (!payload.email || typeof payload.exp !== "number" || payload.exp < Date.now()) {
      return null;
    }
    if (payload.email.toLowerCase() !== process.env.HOST_EMAIL?.toLowerCase()) return null;
    return payload;
  } catch {
    return null;
  }
}

export function getSession(): HostSession | null {
  return readSessionToken(cookies().get(SESSION_COOKIE)?.value);
}

export function sessionCookie(token: string) {
  const secure = process.env.NODE_ENV === "production" ? "; Secure" : "";
  return `${SESSION_COOKIE}=${token}; HttpOnly; Path=/; SameSite=Lax; Max-Age=${MAX_AGE_SECONDS}${secure}`;
}

export function clearSessionCookie() {
  const secure = process.env.NODE_ENV === "production" ? "; Secure" : "";
  return `${SESSION_COOKIE}=; HttpOnly; Path=/; SameSite=Lax; Max-Age=0${secure}`;
}

function memoryBlocked(ip: string) {
  const bucket = memoryAttempts.get(ip);
  return Boolean(bucket && bucket.reset > Date.now() && bucket.count >= MAX_ATTEMPTS);
}

export async function loginBlocked(ip: string) {
  if (memoryBlocked(ip)) return true;
  if (!(await ensureSchema())) return false;
  const result = await dbQuery<{ attempts: number; reset_at: string }>(
    "SELECT attempts, reset_at FROM login_attempts WHERE ip = $1",
    [ip]
  );
  if (!result.ok || !result.rows[0]) return false;
  const reset = new Date(result.rows[0].reset_at).getTime();
  if (reset < Date.now()) return false;
  return result.rows[0].attempts >= MAX_ATTEMPTS;
}

export async function recordLoginFailure(ip: string) {
  const now = Date.now();
  const current = memoryAttempts.get(ip);
  if (!current || current.reset < now) {
    memoryAttempts.set(ip, { count: 1, reset: now + WINDOW_MS });
  } else {
    current.count += 1;
  }
  if (!(await ensureSchema())) return;
  const reset = new Date(now + WINDOW_MS).toISOString();
  await dbQuery(
    `INSERT INTO login_attempts (ip, attempts, reset_at)
     VALUES ($1, 1, $2)
     ON CONFLICT (ip) DO UPDATE SET
       attempts = CASE WHEN login_attempts.reset_at < now() THEN 1 ELSE login_attempts.attempts + 1 END,
       reset_at = CASE WHEN login_attempts.reset_at < now() THEN $2 ELSE login_attempts.reset_at END`,
    [ip, reset]
  );
}

export async function clearLoginFailures(ip: string) {
  memoryAttempts.delete(ip);
  if (!(await ensureSchema())) return;
  await dbQuery("DELETE FROM login_attempts WHERE ip = $1", [ip]);
}

export async function verifyHost(email: string, password: string) {
  if (!authConfigured()) return "unconfigured" as const;
  if (!email || !password || password.length > 200 || email.length > 200) {
    return "invalid" as const;
  }
  const emailMatch =
    email.trim().toLowerCase() === process.env.HOST_EMAIL!.trim().toLowerCase();
  let passwordMatch = false;
  try {
    passwordMatch = await bcrypt.compare(password, process.env.HOST_PASSWORD_HASH!);
  } catch {
    passwordMatch = false;
  }
  return emailMatch && passwordMatch ? ("ok" as const) : ("invalid" as const);
}

export function newSecret() {
  return randomBytes(32).toString("base64url");
}
