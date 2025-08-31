import { MetadataRoute } from "next";
import { SITE } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = SITE.DOMAIN;
  const now = new Date();
  const pages = ["", "/about", "/services", "/works", "/pricing", "/contact", "/privacy", "/terms"];
  return pages.map((p) => ({
    url: `${base}${p}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: p === "" ? 1 : 0.6
  }));
}
