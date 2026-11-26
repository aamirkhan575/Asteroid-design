import type { MetadataRoute } from "next";
import { site } from "@/config/site";

/** /robots.txt: everything is crawlable, including by AI search crawlers, and the sitemap is declared. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/" }],
    sitemap: `${site.url}/sitemap.xml`,
    host: site.url,
  };
}
