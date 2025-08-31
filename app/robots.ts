import { SITE } from "@/lib/site";

export default function robots() {
  const base = SITE.DOMAIN;
  return {
    rules: [{ userAgent: "*", allow: "/" }],
    sitemap: `${base}/sitemap.xml`,
    host: base
  };
}
