export type VideoPlatform = "youtube" | "instagram";

export interface VideoItem {
  id: string;
  title: string;
  description: string;
  thumbnail: string;
  publishedAt: string;
  duration: string;
  viewCount: string;
  url: string;
  isShort: boolean;
  platform: VideoPlatform;
}

export interface SeriesConfig {
  slug: string;
  title: string;
  description: string;
  videoIds: string[];
}

export interface ChecklistItem {
  id: string;
  label: string;
  hint: string;
  category: string;
}
