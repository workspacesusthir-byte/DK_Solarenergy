import "server-only";
import { cache } from "react";
import type { RowDataPacket } from "mysql2";
import { getMysqlErrorCode, getMysqlPool, hasMysqlConfig } from "@/lib/mysql";
import {
  defaultSiteSettings,
  type SiteSettings,
} from "@/types/site-settings";
import type { FooterLinkGroup } from "@/types/navigation";

interface SettingsRow extends RowDataPacket {
  settingsJson: string;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

export function normalizeSiteSettings(value: unknown): SiteSettings {
  if (!isRecord(value)) return defaultSiteSettings;
  return {
    siteName: readString(value, "siteName"),
    siteTitle: readString(value, "siteTitle"),
    siteDescription: readString(value, "siteDescription"),
    contactEmail: readString(value, "contactEmail"),
    contactPhone: readString(value, "contactPhone"),
    headerCtaLabel: readString(value, "headerCtaLabel"),
    headerCtaHref: readString(value, "headerCtaHref"),
    navigation: Array.isArray(value.navigation)
      ? value.navigation.filter(isNavItem)
      : defaultSiteSettings.navigation,
    footerIntro: readString(value, "footerIntro"),
    footerCtaLabel: readString(value, "footerCtaLabel"),
    footerCtaHref: readString(value, "footerCtaHref"),
    footerLinkGroups: Array.isArray(value.footerLinkGroups)
      ? value.footerLinkGroups.filter(isFooterLinkGroup)
      : defaultSiteSettings.footerLinkGroups,
    seoTitle: readString(value, "seoTitle"),
    seoDescription: readString(value, "seoDescription"),
    ogTitle: readString(value, "ogTitle"),
    ogDescription: readString(value, "ogDescription"),
    ogImage: readString(value, "ogImage"),
    siteIcon: readString(value, "siteIcon"),
  };
}

type StringSettingKey = {
  [Key in keyof SiteSettings]: SiteSettings[Key] extends string ? Key : never;
}[keyof SiteSettings];

function readString(value: Record<string, unknown>, key: StringSettingKey) {
  const field = value[key];
  return typeof field === "string" ? field : defaultSiteSettings[key];
}

function isNavItem(value: unknown): value is { label: string; href: string } {
  return (
    isRecord(value) &&
    typeof value.label === "string" &&
    typeof value.href === "string"
  );
}

function isFooterLinkGroup(value: unknown): value is FooterLinkGroup {
  return (
    isRecord(value) &&
    typeof value.title === "string" &&
    Array.isArray(value.links) &&
    value.links.every(isNavItem)
  );
}

export async function readSiteSettings(): Promise<SiteSettings> {
  if (!hasMysqlConfig()) return defaultSiteSettings;

  const [rows] = await getMysqlPool().query<SettingsRow[]>(
    "SELECT settings_json AS settingsJson FROM site_settings WHERE settings_key = 'global' LIMIT 1"
  );
  if (rows.length === 0) return defaultSiteSettings;

  let settings: unknown;
  try {
    settings = JSON.parse(rows[0].settingsJson);
  } catch {
    throw new Error("The saved site settings are not valid JSON.");
  }
  return normalizeSiteSettings(settings);
}

export const readPublicSiteSettings = cache(async (): Promise<SiteSettings> => {
  try {
    return await readSiteSettings();
  } catch (error) {
    console.error(
      "Could not load public site settings; using built-in defaults.",
      getMysqlErrorCode(error)
    );
    return defaultSiteSettings;
  }
});
