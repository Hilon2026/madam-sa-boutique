import type { MetadataRoute } from "next";
import { BOUTIQUE_CONFIG } from "@/config/boutique";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${BOUTIQUE_CONFIG.brand.siteUrl}/sitemap.xml`,
  };
}
