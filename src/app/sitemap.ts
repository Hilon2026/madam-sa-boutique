import type { MetadataRoute } from "next";
import { BOUTIQUE_CONFIG } from "@/config/boutique";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: BOUTIQUE_CONFIG.brand.siteUrl,
      lastModified: new Date("2026-12-12"),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
