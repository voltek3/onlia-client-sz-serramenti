import type { MetadataRoute } from "next";
import { SITE_ROUTES, SITE_URL } from "@/data/site-data";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date("2026-12-27T12:00:00Z");
  return SITE_ROUTES.map((route) => ({
    url: `${SITE_URL}${route === "/" ? "" : route}`,
    lastModified: now,
    changeFrequency: route === "/" ? "weekly" : "monthly",
    priority:
      route === "/"
        ? 1.0
        : route.startsWith("/prodotti/")
          ? 0.9
          : route === "/privacy" || route === "/cookie-policy" || route === "/note-legali"
            ? 0.3
            : 0.8,
  }));
}
