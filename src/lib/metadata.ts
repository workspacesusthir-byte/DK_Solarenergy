import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { readPublicSiteSettings } from "@/lib/site-settings";

interface PageMetadataOptions {
  title: string;
  description: string;
  path: string;
  image?: string;
  imageAlt?: string;
}

export async function createPageMetadata({
  title,
  description,
  path,
  image = "/images/hero/hero-solar-estate.jpg",
  imageAlt = "Solar panels on a suburban rooftop with tree-lined homes in the distance",
}: PageMetadataOptions): Promise<Metadata> {
  const settings = await readPublicSiteSettings();
  const socialTitle = settings.ogTitle || title;
  const socialDescription = settings.ogDescription || description;
  const socialImage = settings.ogImage || image;
  return {
    title: path === "/" ? settings.seoTitle || title : title,
    description: path === "/" ? settings.seoDescription || description : description,
    alternates: {
      canonical: path,
    },
    openGraph: {
      title: socialTitle,
      description: socialDescription,
      url: path,
      siteName: settings.siteName || siteConfig.name,
      locale: "en_IN",
      type: "website",
      images: [{ url: socialImage, alt: settings.ogTitle || imageAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description: socialDescription,
      images: [socialImage],
    },
  };
}
