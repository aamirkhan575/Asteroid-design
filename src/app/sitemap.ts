import type { MetadataRoute } from "next";
import { landingPages } from "@/content/landing-pages";
import { absoluteUrl } from "@/lib/contact";

/** /sitemap.xml: generated from the route list, so new landing pages are included automatically. */
export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return [
    { url: absoluteUrl("/"), lastModified, changeFrequency: "monthly", priority: 1 },
    ...landingPages.map((page) => ({
      url: absoluteUrl(`/${page.slug}`),
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.9,
    })),
  ];
}
