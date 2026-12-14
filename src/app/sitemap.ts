import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/data/portfolio";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE_CONFIG.website,
      lastModified: new Date("2026-12-15"),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
