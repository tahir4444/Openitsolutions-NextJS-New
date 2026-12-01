import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/lib/site-config";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  const baseUrl = SITE_CONFIG.url.replace(/\/$/, "");
  return {
    rules: {
      userAgent: "*",
      allow: ["/", "/assets/"],
      disallow: ["/api/", "/docs/"],
    },
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
