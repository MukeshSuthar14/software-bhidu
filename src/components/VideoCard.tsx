import Image from "next/image";
import { displayTitle, formatDuration } from "@/lib/youtube";
import type { VideoItem } from "@/types/video";

interface VideoCardProps {
  video: VideoItem;
  variant?: "default" | "short";
}

export function VideoCard({ video, variant = "default" }: VideoCardProps) {
  const isShort = variant === "short";
  const duration = formatDuration(video.duration);

  return (
    <a
      href={video.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group block"
    >
      <div
        className={`on-board relative overflow-hidden rounded-lg bg-board outline-accent group-hover:outline-3 ${
          isShort ? "aspect-[9/16]" : "aspect-video"
        }`}
      >
        {video.thumbnail ? (
          <>
            <Image
              src={video.thumbnail}
              alt=""
              fill
              sizes={
                isShort
                  ? "(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                  : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              }
              className="object-cover duration-300 motion-safe:transition-transform motion-safe:group-hover:scale-105"
            />
            <span
              aria-hidden="true"
              className="absolute inset-0 m-auto grid size-14 place-items-center rounded-full bg-lime text-board opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" className="ml-1 size-7">
                <path d="M6 4v16l14-8z" />
              </svg>
            </span>
            {duration && (
              <span className="led absolute right-2 bottom-2 rounded-sm bg-board px-2 text-lg">
                {duration}
              </span>
            )}
          </>
        ) : (
          <span className="led flex h-full items-center justify-center text-5xl sm:text-6xl">
            {duration}
          </span>
        )}
      </div>
      <h3 className="mt-3 line-clamp-3 text-lg leading-snug font-semibold underline-offset-4 group-hover:underline">
        {displayTitle(video.title)}
      </h3>
      <p className="mt-1 text-mist">
        {Number(video.viewCount || 0).toLocaleString("en-IN")} views
      </p>
    </a>
  );
}
