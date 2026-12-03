import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/lib/site-config";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = SITE_CONFIG.url.replace(/\/$/, "");
  const routes = [
    { path: "/", priority: 1.0, changeFrequency: "weekly" as const, lastModified: "2026-12-04" },
    { path: "/portfolio", priority: 0.9, changeFrequency: "weekly" as const, lastModified: "2026-12-04" },
    { path: "/profile", priority: 0.9, changeFrequency: "monthly" as const, lastModified: "2026-12-04" },
    { path: "/pos-software", priority: 0.9, changeFrequency: "monthly" as const, lastModified: "2026-12-04" },
    { path: "/ecommerce-development", priority: 0.85, changeFrequency: "monthly" as const, lastModified: "2026-12-04" },
    { path: "/mobile-app-development", priority: 0.85, changeFrequency: "monthly" as const, lastModified: "2026-12-04" },
    { path: "/custom-software", priority: 0.85, changeFrequency: "monthly" as const, lastModified: "2026-12-04" },
    { path: "/card", priority: 0.8, changeFrequency: "monthly" as const, lastModified: "2026-12-04" },
    { path: "/visiting-card", priority: 0.7, changeFrequency: "monthly" as const, lastModified: "2026-12-04" },
    { path: "/privacy-policy", priority: 0.4, changeFrequency: "yearly" as const, lastModified: "2026-12-04" },
    { path: "/terms", priority: 0.4, changeFrequency: "yearly" as const, lastModified: "2026-12-04" },
  ];

  return routes.map((route) => ({
    url: route.path === "/" ? `${baseUrl}/` : `${baseUrl}${route.path}`,
    lastModified: new Date(route.lastModified),
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
