import type { MetadataRoute } from "next";
import { SERIES_LIST } from "@/data/series";
import { SITE_URL } from "@/lib/site";

const STATIC_ROUTES = ["", "/videos", "/shorts", "/checklist", "/about"];

export default function sitemap(): MetadataRoute.Sitemap {
  const seriesRoutes = SERIES_LIST.map((series) => `/series/${series.slug}`);

  return [...STATIC_ROUTES, ...seriesRoutes].map((route) => ({
    url: `${SITE_URL}${route}`,
  }));
}
