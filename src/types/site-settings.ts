import type { FooterLinkGroup, NavItem } from "@/types/navigation";
import {
  footerLinkGroups,
  headerCta,
  mainNavigation,
} from "@/config/navigation";
import { siteConfig } from "@/config/site";

export interface SiteSettings {
  siteName: string;
  siteTitle: string;
  siteDescription: string;
  contactEmail: string;
  contactPhone: string;
  headerCtaLabel: string;
  headerCtaHref: string;
  navigation: NavItem[];
  footerIntro: string;
  footerCtaLabel: string;
  footerCtaHref: string;
  footerLinkGroups: FooterLinkGroup[];
  seoTitle: string;
  seoDescription: string;
  ogTitle: string;
  ogDescription: string;
  ogImage: string;
  siteIcon: string;
}

export const defaultSiteSettings: SiteSettings = {
  siteName: siteConfig.name,
  siteTitle: siteConfig.title,
  siteDescription: siteConfig.description,
  contactEmail: siteConfig.contact.email,
  contactPhone: "",
  headerCtaLabel: headerCta.label,
  headerCtaHref: headerCta.href,
  navigation: mainNavigation,
  footerIntro: siteConfig.footerIntro,
  footerCtaLabel: "Talk to Our Solar Team",
  footerCtaHref: "/contact",
  footerLinkGroups,
  seoTitle: siteConfig.title,
  seoDescription: siteConfig.description,
  ogTitle: siteConfig.title,
  ogDescription: siteConfig.description,
  ogImage: "/images/hero/hero-solar-estate.jpg",
  siteIcon: "/images/brand/dk-logo.svg",
};
