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
  {
    slug: "chalo-system-design",
    title: "Chalo App System Design",
    description:
      "Build an Uber-like app called Chalo, one concept at a time: client-server, database, cache, load balancer, queue, and scaling.",
    videoIds: [
      "TbiDBMjiGGQ",
      "6jN-U9gmW_U",
      "EoUHAyKNQt8",
      "CotFRaMp-HY",
      "5RdrFr2fA8Y",
      "1dq0w0oIVTk",
      "mLR-SLlWZsU",
    ],
  },
  {
    slug: "ai-engineering",
    title: "AI Engineering",
    description:
      "AI for backend developers: AI vs ML vs Deep Learning vs GenAI, how a machine learns, and how MCP connects AI to your tools.",
    videoIds: ["8zlDWlxO1nM", "-4vOpYk0aH4", "Zf9ietG0Cb4"],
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
