import { NextResponse } from "next/server";
import {
  clearCmsSessionCookie,
  createCmsSessionToken,
  getCmsAuthConfig,
  hasValidCmsSession,
  setCmsSessionCookie,
  secureStringEqual,
} from "@/lib/cms-auth";

export const runtime = "nodejs";

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

export async function GET(request: Request) {
  const config = getCmsAuthConfig();
  if (!config) {
    return Response.json(
      { error: "CMS sign-in is not configured on this server." },
      { status: 503, headers: { "Cache-Control": "no-store" } }
    );
  }

  if (!hasValidCmsSession(request, config.sessionSecret)) {
    return Response.json(
      { error: "Sign in to view the CMS." },
      { status: 401, headers: { "Cache-Control": "no-store" } }
    );
  }

  return Response.json(
    { authenticated: true },
    { headers: { "Cache-Control": "no-store" } }
  );
}

export async function POST(request: Request) {
  const config = getCmsAuthConfig();
  if (!config) {
    return Response.json(
      { error: "CMS sign-in is not configured on this server." },
      { status: 503, headers: { "Cache-Control": "no-store" } }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid sign-in request." }, { status: 400 });
  }

  if (
    !isRecord(body) ||
    typeof body.username !== "string" ||
    typeof body.password !== "string" ||
    body.username.length > 100 ||
    body.password.length > 500
  ) {
    return Response.json({ error: "Enter your CMS credentials." }, { status: 400 });
  }

  if (
    !secureStringEqual(body.username, config.username) ||
    !secureStringEqual(body.password, config.password)
  ) {
    return Response.json({ error: "Invalid username or password." }, { status: 401 });
  }

  const response = NextResponse.json(
    { authenticated: true },
    { headers: { "Cache-Control": "no-store" } }
  );
  setCmsSessionCookie(
    response,
    createCmsSessionToken(config.sessionSecret)
  );
  return response;
}

export async function DELETE() {
  const response = NextResponse.json(
    { authenticated: false },
    { headers: { "Cache-Control": "no-store" } }
  );
  clearCmsSessionCookie(response);
  return response;
}
