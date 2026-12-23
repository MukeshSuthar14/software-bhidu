import type { SeriesConfig } from "@/types/video";

export const SERIES_LIST: SeriesConfig[] = [
  {
    slug: "slow-api",
    title: "Slow API",
    description:
      "Step-by-step backend fixes for sluggish endpoints: indexing, N+1 queries, caching, and connection pooling.",
    videoIds: [
      "sample-video-1",
      "sample-video-2",
      "sample-video-3",
      "sample-short-1",
    ],
  },
];

export function getSeriesBySlug(slug: string): SeriesConfig | undefined {
  return SERIES_LIST.find((series) => series.slug === slug);
}
