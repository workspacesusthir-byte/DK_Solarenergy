import { getCmsAuthConfig, hasValidCmsSession } from "@/lib/cms-auth";
import { getMysqlErrorCode, getMysqlPool, hasMysqlConfig } from "@/lib/mysql";
import { readSiteSettings } from "@/lib/site-settings";
import { defaultSiteSettings } from "@/types/site-settings";
import type { SiteSettings } from "@/types/site-settings";

export const runtime = "nodejs";

function authorize(request: Request): Response | null {
  const config = getCmsAuthConfig();
  if (!config) {
    return Response.json(
      { error: "CMS sign-in is not configured on this server." },
      { status: 503, headers: { "Cache-Control": "no-store" } }
    );
  }
  if (!hasValidCmsSession(request, config.sessionSecret)) {
    return Response.json(
      { error: "Sign in to manage site settings." },
      { status: 401, headers: { "Cache-Control": "no-store" } }
    );
  }
  if (!hasMysqlConfig()) {
    return Response.json(
      { error: "MySQL is not configured on this server." },
      { status: 503, headers: { "Cache-Control": "no-store" } }
    );
  }
  return null;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function validateSettings(value: unknown): value is SiteSettings {
  if (!isRecord(value)) return false;
  const textFields: (keyof SiteSettings)[] = [
    "siteName",
    "siteTitle",
    "siteDescription",
    "contactEmail",
    "contactPhone",
    "headerCtaLabel",
    "headerCtaHref",
    "footerIntro",
    "footerCtaLabel",
    "footerCtaHref",
    "seoTitle",
    "seoDescription",
    "ogTitle",
    "ogDescription",
    "ogImage",
    "siteIcon",
  ];
  if (
    !textFields.every(
      (field) =>
        typeof value[field] === "string" &&
        value[field].length <= 2000
    )
  ) {
    return false;
  }
  if (
    !Array.isArray(value.navigation) ||
    !Array.isArray(value.footerLinkGroups) ||
    value.navigation.length > 30 ||
    value.footerLinkGroups.length > 10
  ) {
    return false;
  }
  const isLink = (link: unknown) =>
    isRecord(link) &&
    typeof link.label === "string" &&
    link.label.length <= 100 &&
    typeof link.href === "string" &&
    link.href.length <= 500 &&
    isSafeHref(link.href);
  const isAssetUrl = (url: unknown) =>
    typeof url === "string" &&
    (url === "" ||
      (/^\/(?!\/)/.test(url) && !url.includes("\\") && !url.includes("..")) ||
      /^https?:\/\/\S+$/i.test(url));
  return (
    value.navigation.every(isLink) &&
    value.footerLinkGroups.every(
      (group) =>
        isRecord(group) &&
        typeof group.title === "string" &&
        group.title.length <= 100 &&
        Array.isArray(group.links) &&
        group.links.length <= 30 &&
        group.links.every(isLink)
    ) &&
    isSafeHref(value.headerCtaHref) &&
    isSafeHref(value.footerCtaHref) &&
    isAssetUrl(value.ogImage) &&
    isAssetUrl(value.siteIcon) &&
    (value.contactEmail === "" ||
      (typeof value.contactEmail === "string" &&
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.contactEmail)))
  );
}

function isSafeHref(value: unknown): value is string {
  if (typeof value !== "string") return false;
  return (
    /^\/(?!\/)/.test(value) ||
    /^(https?:\/\/|mailto:|tel:)\S+$/i.test(value)
  );
}

export async function GET(request: Request) {
  const authorizationError = authorize(request);
  if (authorizationError) return authorizationError;

  try {
    const settings = await readSiteSettings();
    return Response.json(
      { settings },
      { headers: { "Cache-Control": "no-store" } }
    );
  } catch (error) {
    console.error(
      "Could not load CMS site settings.",
      getMysqlErrorCode(error)
    );
    return Response.json(
      { error: "Settings could not be loaded. Check the site settings database table." },
      { status: 503, headers: { "Cache-Control": "no-store" } }
    );
  }
}

export async function PUT(request: Request) {
  const authorizationError = authorize(request);
  if (authorizationError) return authorizationError;

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid settings data." }, { status: 400 });
  }
  if (!isRecord(body) || !validateSettings(body.settings)) {
    return Response.json(
      { error: "Settings are invalid or exceed the allowed field limits." },
      { status: 400 }
    );
  }

  try {
    const settings = body.settings;
    await getMysqlPool().execute(
      `INSERT INTO site_settings (settings_key, settings_json)
       VALUES ('global', ?)
       ON DUPLICATE KEY UPDATE settings_json = VALUES(settings_json)`,
      [JSON.stringify(settings)]
    );
    return Response.json(
      { settings },
      { headers: { "Cache-Control": "no-store" } }
    );
  } catch (error) {
    console.error(
      "Could not save CMS site settings.",
      getMysqlErrorCode(error)
    );
    return Response.json(
      { error: "Settings could not be saved. Check the MySQL connection and site settings table." },
      { status: 503, headers: { "Cache-Control": "no-store" } }
    );
  }
}
