import { displayTitle, formatDuration } from "@/lib/youtube";
import type { VideoItem } from "@/types/video";

interface SeriesRouteProps {
  videos: VideoItem[];
  showDescriptions?: boolean;
}

export function SeriesRoute({ videos, showDescriptions = false }: SeriesRouteProps) {
  return (
    <ol>
      {videos.map((video, index) => (
        <li
          key={video.id}
          className="relative pb-8 pl-12 before:absolute before:top-4 before:bottom-[-1rem] before:left-[11px] before:w-1.5 before:bg-lime last:pb-0 last:before:hidden"
        >
          <span
            aria-hidden="true"
            className="absolute top-0.5 left-0 size-7 rounded-full border-[6px] border-lime bg-night"
          />
          <a
            href={video.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-baseline justify-between gap-6"
          >
            <span className="text-xl leading-snug font-semibold underline-offset-4 group-hover:underline sm:text-2xl">
              <span className="sr-only">Episode {index + 1}: </span>
              {displayTitle(video.title)}
            </span>
            <span className="led text-xl sm:text-2xl">
              {formatDuration(video.duration)}
            </span>
          </a>
          {showDescriptions && video.description && (
            <p className="mt-2 line-clamp-2 max-w-xl text-lg text-mist">
              {displayTitle(video.description)}
            </p>
          )}
        </li>
      ))}
    </ol>
  );
}
