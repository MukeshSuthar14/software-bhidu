import Image from "next/image";
import { displayTitle, formatDuration } from "@/lib/youtube";
import type { VideoItem } from "@/types/video";

interface VideoCardProps {
  video: VideoItem;
}

export function VideoCard({ video }: VideoCardProps) {
  const { isShort } = video;
  const duration = formatDuration(video.duration);

  return (
    <a href={video.url} target="_blank" rel="noopener noreferrer" className="pull-up group block">
      <div
        className={`on-board relative overflow-hidden rounded-[22px] bg-band-sky outline-accent group-hover:outline-3 ${
          isShort ? "aspect-[9/16]" : "aspect-video"
        }`}
      >
        {video.thumbnail ? (
          <Image
            src={video.thumbnail}
            alt=""
            fill
            sizes={
              isShort
                ? "(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                : "(max-width: 640px) 100vw, 50vw"
            }
            className="object-cover duration-300 motion-safe:transition-transform motion-safe:group-hover:scale-105"
          />
        ) : (
          <span className="absolute inset-0 grid place-items-center">
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" className="size-16 text-white">
              <path d="M6 4v16l14-8z" />
            </svg>
          </span>
        )}
        {duration && (
          <span className="absolute right-3 bottom-3 rounded-full bg-white px-3 py-0.5 font-semibold text-board tabular-nums">
            {duration}
          </span>
        )}
      </div>
      <h3 className="mt-3 line-clamp-3 text-xl leading-snug font-bold underline-offset-4 group-hover:underline">
        {displayTitle(video.title)}
      </h3>
      <p className="mt-1 text-mist">
        {Number(video.viewCount || 0).toLocaleString("en-IN")} views
      </p>
    </a>
  );
}
