import type { MetadataRoute } from "next";
import { SERIES_LIST } from "@/data/series";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

  const staticRoutes = ["", "/videos", "/shorts", "/checklist", "/about"].map(
    (route) => ({
      url: `${baseUrl}${route}`,
      lastModified: new Date(),
    })
  );

  const seriesRoutes = SERIES_LIST.map((series) => ({
    url: `${baseUrl}/series/${series.slug}`,
    lastModified: new Date(),
  }));

  return [...staticRoutes, ...seriesRoutes];
}
