
import { createHash, createHmac, timingSafeEqual } from "node:crypto";
import { io } from "next/cache";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export const ADMIN_COOKIE_NAME = "artanity_admin";
export const ADMIN_SESSION_MAX_AGE_SECONDS = 60 * 60 * 24 * 7; // 7 days

function getSecret(): string {
  return process.env.ADMIN_PASSWORD ?? "";
}

function safeEqual(a: string, b: string): boolean {
  const hashA = createHash("sha256").update(a).digest();
  const hashB = createHash("sha256").update(b).digest();
  return timingSafeEqual(hashA, hashB);
}

function signExpiry(expiryMs: number, secret: string): string {
  return createHmac("sha256", secret)
    .update(`artanity-admin-session:${expiryMs}`)
    .digest("hex");
}

export function isAdminPasswordConfigured(): boolean {
  return getSecret().trim().length > 0;
}

export function verifyAdminPassword(candidate: string): boolean {
  const secret = getSecret();
  if (!secret) return false;
  return safeEqual(candidate, secret);
}

export function createAdminSessionToken(): string {
  const secret = getSecret();
  if (!secret) {
    throw new Error("ADMIN_PASSWORD is not configured in environment variables.");
  }
  const expiryMs = Date.now() + ADMIN_SESSION_MAX_AGE_SECONDS * 1000;
  return `${expiryMs}.${signExpiry(expiryMs, secret)}`;
}

export function verifyAdminSessionToken(token: string | undefined | null): boolean {
  const secret = getSecret();
  if (!secret || !token) return false;

  const parts = token.split(".");
  if (parts.length !== 2) return false;

  const [expiryStr, signature] = parts;
  const expiryMs = Number(expiryStr);
  if (!Number.isSafeInteger(expiryMs) || expiryMs <= Date.now()) return false;

  return safeEqual(signature, signExpiry(expiryMs, secret));
}

export async function isAdminAuthenticated(): Promise<boolean> {
  // Required under Cache Components + partialPrefetching: cookies() can resolve during
  // runtime prerendering, and verifyAdminSessionToken reads Date.now() below.
  await io();
  const cookieStore = await cookies();
  return verifyAdminSessionToken(cookieStore.get(ADMIN_COOKIE_NAME)?.value);
}

// Call inside every admin Server Action — Server Actions are publicly POST-able endpoints.
export async function requireAdmin(): Promise<void> {
  if (!(await isAdminAuthenticated())) {
    throw new Error(
      "Admin session expired or not signed in. Please log in again at /admin/login."
    );
  }
}

// Call inside admin page data loaders (inside a <Suspense> boundary).
export async function requireAdminPage(): Promise<void> {
  if (!(await isAdminAuthenticated())) {
    redirect("/admin/login");
  }
}
