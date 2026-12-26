import type { SeriesConfig, VideoItem } from "@/types/video";

export const SERIES_LIST: SeriesConfig[] = [
  {
    slug: "slow-api",
    title: "Slow API",
    description:
      "Step-by-step backend fixes for sluggish endpoints: indexing, N+1 queries, caching, and connection pooling.",
    videoIds: [
      "Z-i-B5HegWs",
      "qpTpMB2R3qg",
      "yqJNcsfMhek",
      "a97bmerakik",
      "JFkKj5cxuq4",
    ],
  },
];

export function getSeriesBySlug(slug: string): SeriesConfig | undefined {
  return SERIES_LIST.find((series) => series.slug === slug);
}

export function getSeriesVideos(
  series: SeriesConfig,
  videos: VideoItem[]
): VideoItem[] {
  const videoMap = new Map(videos.map((v) => [v.id, v]));
  return series.videoIds
    .map((id) => videoMap.get(id))
    .filter((v): v is VideoItem => Boolean(v));
}
