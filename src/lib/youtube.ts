import { SAMPLE_VIDEOS } from "@/data/sample";
import { MANUAL_SHORT_IDS } from "@/data/shorts";
import type { VideoItem } from "@/types/video";

const YOUTUBE_API_BASE = "https://www.googleapis.com/youtube/v3";
const REVALIDATE_SECONDS = 3600;
const MAX_PLAYLIST_PAGES = 5;

interface ChannelsResponse {
  items?: Array<{
    contentDetails?: {
      relatedPlaylists?: {
        uploads?: string;
      };
    };
  }>;
}

interface PlaylistItemsResponse {
  nextPageToken?: string;
  items?: Array<{
    contentDetails?: {
      videoId?: string;
    };
  }>;
}

interface VideosResponse {
  items?: Array<{
    id: string;
    snippet?: {
      title?: string;
      description?: string;
      publishedAt?: string;
      thumbnails?: {
        maxres?: { url?: string };
        high?: { url?: string };
        medium?: { url?: string };
        default?: { url?: string };
      };
    };
    contentDetails?: {
      duration?: string;
    };
    statistics?: {
      viewCount?: string;
    };
  }>;
}

function isShortVideo(id: string, title: string, description: string): boolean {
  if (MANUAL_SHORT_IDS.includes(id)) {
    return true;
  }
  const combined = `${title}\n${description}`.toLowerCase();
  return combined.includes("#shorts");
}

async function fetchYouTubeJson<T>(url: string): Promise<T | null> {
  try {
    const res = await fetch(url, {
      next: { revalidate: REVALIDATE_SECONDS },
    });
    if (!res.ok) {
      return null;
    }
    return (await res.json()) as T;
  } catch {
    return null;
  }
}

async function fetchUploadsPlaylistId(
  apiKey: string,
  handle: string
): Promise<string | null> {
  const normalizedHandle = handle.startsWith("@") ? handle : `@${handle}`;
  const params = new URLSearchParams({
    part: "contentDetails",
    forHandle: normalizedHandle,
    key: apiKey,
  });

  const data = await fetchYouTubeJson<ChannelsResponse>(
    `${YOUTUBE_API_BASE}/channels?${params.toString()}`
  );

  return data?.items?.[0]?.contentDetails?.relatedPlaylists?.uploads ?? null;
}

async function fetchPlaylistVideoIds(
  apiKey: string,
  playlistId: string
): Promise<string[]> {
  const videoIds: string[] = [];
  let pageToken: string | undefined;

  for (let page = 0; page < MAX_PLAYLIST_PAGES; page++) {
    const params = new URLSearchParams({
      part: "contentDetails",
      playlistId,
      maxResults: "50",
      key: apiKey,
    });
    if (pageToken) {
      params.set("pageToken", pageToken);
    }

    const data = await fetchYouTubeJson<PlaylistItemsResponse>(
      `${YOUTUBE_API_BASE}/playlistItems?${params.toString()}`
    );

    if (!data?.items?.length) {
      break;
    }

    for (const item of data.items) {
      const id = item.contentDetails?.videoId;
      if (id) {
        videoIds.push(id);
      }
    }

    if (!data.nextPageToken) {
      break;
    }
    pageToken = data.nextPageToken;
  }

  return videoIds;
}

async function fetchVideosDetails(
  apiKey: string,
  videoIds: string[]
): Promise<VideoItem[]> {
  const results: VideoItem[] = [];

  for (let i = 0; i < videoIds.length; i += 50) {
    const chunk = videoIds.slice(i, i + 50);
    const params = new URLSearchParams({
      part: "snippet,contentDetails,statistics",
      id: chunk.join(","),
      key: apiKey,
    });

    const data = await fetchYouTubeJson<VideosResponse>(
      `${YOUTUBE_API_BASE}/videos?${params.toString()}`
    );

    if (!data?.items) {
      continue;
    }

    for (const item of data.items) {
      const title = item.snippet?.title ?? "Untitled";
      const description = item.snippet?.description ?? "";
      const thumbnails = item.snippet?.thumbnails;
      const thumbnail =
        thumbnails?.maxres?.url ??
        thumbnails?.high?.url ??
        thumbnails?.medium?.url ??
        thumbnails?.default?.url ??
        "";
      const short = isShortVideo(item.id, title, description);

      results.push({
        id: item.id,
        title,
        description,
        thumbnail,
        publishedAt: item.snippet?.publishedAt ?? "",
        duration: item.contentDetails?.duration ?? "",
        viewCount: item.statistics?.viewCount ?? "0",
        url: short
          ? `https://www.youtube.com/shorts/${item.id}`
          : `https://www.youtube.com/watch?v=${item.id}`,
        isShort: short,
        platform: "youtube",
      });
    }
  }

  return results;
}

export async function getAllVideos(): Promise<{
  videos: VideoItem[];
  isSample: boolean;
}> {
  const apiKey = process.env.YOUTUBE_API_KEY?.trim();
  const handle = process.env.YOUTUBE_HANDLE?.trim() || "@software_bhidu";

  if (!apiKey) {
    return { videos: SAMPLE_VIDEOS, isSample: true };
  }

  const uploadsId = await fetchUploadsPlaylistId(apiKey, handle);
  if (!uploadsId) {
    return { videos: SAMPLE_VIDEOS, isSample: true };
  }

  const videoIds = await fetchPlaylistVideoIds(apiKey, uploadsId);
  if (videoIds.length === 0) {
    return { videos: SAMPLE_VIDEOS, isSample: true };
  }

  const videos = await fetchVideosDetails(apiKey, videoIds);
  if (videos.length === 0) {
    return { videos: SAMPLE_VIDEOS, isSample: true };
  }

  return { videos, isSample: false };
}

export function formatDuration(isoDuration: string): string {
  const match = isoDuration.match(/PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?/);
  if (!match) return "";
  const hours = Number(match[1] ?? 0);
  const minutes = Number(match[2] ?? 0);
  const seconds = Number(match[3] ?? 0);
  const pad = (n: number) => String(n).padStart(2, "0");
  return hours > 0
    ? `${hours}:${pad(minutes)}:${pad(seconds)}`
    : `${minutes}:${pad(seconds)}`;
}

export function displayTitle(title: string): string {
  return title.replace(/\s*#shorts\b/gi, "").trim() || title;
}
