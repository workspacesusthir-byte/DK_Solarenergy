import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";

const publicPaths = [
  "/",
  "/about",
  "/services",
  "/projects",
  "/government-schemes",
  "/contact",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return publicPaths.map((path) => ({
    url: new URL(path, siteConfig.url).toString(),
    changeFrequency: path === "/" ? "weekly" : "monthly",
    priority: path === "/" ? 1 : 0.7,
  }));
}
