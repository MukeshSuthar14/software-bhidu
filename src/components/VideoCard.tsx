import Image from "next/image";
import { formatDuration } from "@/lib/youtube";
import type { VideoItem } from "@/types/video";

interface VideoCardProps {
  video: VideoItem;
  variant?: "default" | "short";
}

export function VideoCard({ video, variant = "default" }: VideoCardProps) {
  const isShort = variant === "short";
  const durationLabel = formatDuration(video.duration);

  return (
    <a
      href={video.url}
      target="_blank"
      rel="noopener noreferrer"
      className="video-card group flex flex-col overflow-hidden rounded-xl border border-zinc-800 bg-zinc-950"
    >
      <div
        className={`relative w-full overflow-hidden bg-zinc-900 ${
          isShort ? "aspect-[9/16]" : "aspect-video"
        }`}
      >
        {video.thumbnail ? (
          <Image
            src={video.thumbnail}
            alt={video.title}
            fill
            sizes={
              isShort
                ? "(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            }
            className="object-cover"
          />
        ) : (
          <div className="flex h-full items-center justify-center font-terminal text-xs text-zinc-500">
            No thumbnail
          </div>
        )}

        {durationLabel && (
          <span className="absolute right-2 bottom-2 rounded bg-black/80 px-1.5 py-0.5 font-terminal text-[11px] text-zinc-100">
            {durationLabel}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col justify-between gap-2 p-3.5">
        <h3 className="line-clamp-2 text-sm font-semibold text-zinc-100 group-hover:text-[#A3E635]">
          {video.title}
        </h3>
        <div className="flex items-center justify-between text-xs text-zinc-500">
          <span>{video.isShort ? "Short" : "Video"}</span>
          <span>{Number(video.viewCount || 0).toLocaleString()} views</span>
        </div>
      </div>
    </a>
  );
}
