import { createHash, createHmac, timingSafeEqual } from "node:crypto";
import type { NextResponse } from "next/server";

export const CMS_SESSION_COOKIE = "dk_cms_session";
export const CMS_SESSION_MAX_AGE = 60 * 60 * 8;

export interface CmsAuthConfig {
  username: string;
  password: string;
  sessionSecret: string;
}

export function getCmsAuthConfig(): CmsAuthConfig | null {
  const username = process.env.CMS_ADMIN_USERNAME;
  const password = process.env.CMS_ADMIN_PASSWORD;
  const sessionSecret = process.env.CMS_SESSION_SECRET;

  if (!username || !password || !sessionSecret || sessionSecret.length < 32) {
    return null;
  }

  return { username, password, sessionSecret };
}

export function secureStringEqual(candidate: string, expected: string): boolean {
  const candidateHash = createHash("sha256").update(candidate).digest();
  const expectedHash = createHash("sha256").update(expected).digest();
  return timingSafeEqual(candidateHash, expectedHash);
}

export function createCmsSessionToken(secret: string): string {
  const expiresAt = Math.floor(Date.now() / 1000) + CMS_SESSION_MAX_AGE;
  const signature = createHmac("sha256", secret)
    .update(String(expiresAt))
    .digest("base64url");
  return `${expiresAt}.${signature}`;
}

export function hasValidCmsSession(
  request: Request,
  secret: string
): boolean {
  const cookieHeader = request.headers.get("cookie") ?? "";
  const cookie = cookieHeader
    .split(";")
    .map((part) => part.trim())
    .find((part) => part.startsWith(`${CMS_SESSION_COOKIE}=`));

  if (!cookie) return false;

  const token = cookie.slice(CMS_SESSION_COOKIE.length + 1);
  const [expiresAtValue, suppliedSignature, extra] = token.split(".");
  const expiresAt = Number(expiresAtValue);
  if (
    extra !== undefined ||
    !Number.isSafeInteger(expiresAt) ||
    expiresAt <= Math.floor(Date.now() / 1000) ||
    !suppliedSignature
  ) {
    return false;
  }

  const expectedSignature = createHmac("sha256", secret)
    .update(String(expiresAt))
    .digest("base64url");
  return secureStringEqual(suppliedSignature, expectedSignature);
}

export function setCmsSessionCookie(
  response: NextResponse,
  token: string
): void {
  response.cookies.set(CMS_SESSION_COOKIE, token, {
    httpOnly: true,
    maxAge: CMS_SESSION_MAX_AGE,
    path: "/",
    sameSite: "strict",
    secure: process.env.NODE_ENV === "production",
  });
}

export function clearCmsSessionCookie(response: NextResponse): void {
  response.cookies.set(CMS_SESSION_COOKIE, "", {
    httpOnly: true,
    maxAge: 0,
    path: "/",
    sameSite: "strict",
    secure: process.env.NODE_ENV === "production",
  });
}
