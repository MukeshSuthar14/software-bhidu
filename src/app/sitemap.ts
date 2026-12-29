import type { MetadataRoute } from "next";
import { DOC_TOPICS } from "@/data/docs";
import { SERIES_LIST } from "@/data/series";
import { SITE_URL } from "@/lib/site";

const STATIC_ROUTES = ["", "/videos", "/shorts", "/docs", "/checklist", "/about"];

export default function sitemap(): MetadataRoute.Sitemap {
  const seriesRoutes = SERIES_LIST.map((series) => `/series/${series.slug}`);
  const docRoutes = DOC_TOPICS.map((topic) => `/docs/${topic.slug}`);

  return [...STATIC_ROUTES, ...seriesRoutes, ...docRoutes].map((route) => ({
    url: `${SITE_URL}${route}`,
  }));
}
