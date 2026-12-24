import Image from "next/image";
import { displayTitle, formatDuration } from "@/lib/youtube";
import type { VideoItem } from "@/types/video";

interface VideoCardProps {
  video: VideoItem;
  layout?: "stacked" | "row";
}

export function VideoCard({ video, layout = "stacked" }: VideoCardProps) {
  const isRow = layout === "row";
  const duration = formatDuration(video.duration);

  return (
    <a
      href={video.url}
      target="_blank"
      rel="noopener noreferrer"
      className={`group block ${isRow ? "sm:grid sm:grid-cols-[2fr_3fr] sm:items-center sm:gap-5" : ""}`}
    >
      <div
        className={`relative overflow-hidden rounded-md border border-rule bg-panel group-hover:border-accent ${
          video.isShort ? "aspect-[9/16]" : "aspect-video"
        }`}
      >
        {video.thumbnail ? (
          <Image
            src={video.thumbnail}
            alt=""
            fill
            sizes={
              video.isShort
                ? "(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            }
            className="object-cover"
          />
        ) : (
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="currentColor"
            className="absolute inset-0 m-auto size-12 text-rule group-hover:text-accent"
          >
            <path d="M7 4v16l13-8z" />
          </svg>
        )}
        {duration && (
          <span className="absolute right-2 bottom-2 rounded-sm bg-page px-2 pt-1 font-semibold tabular-nums">
            {duration}
          </span>
        )}
      </div>
      <div className={isRow ? "max-sm:mt-3" : "mt-3"}>
        <h3 className="line-clamp-3 text-lg leading-snug font-semibold group-hover:text-accent">
          {displayTitle(video.title)}
        </h3>
        <p className="mt-1 text-mist">
          {Number(video.viewCount || 0).toLocaleString("en-IN")} views
        </p>
      </div>
    </a>
  );
}
