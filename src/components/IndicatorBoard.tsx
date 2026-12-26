import { displayTitle, formatDuration } from "@/lib/youtube";
import type { VideoItem } from "@/types/video";

export function IndicatorBoard({ videos }: { videos: VideoItem[] }) {
  return (
    <div className="on-board rounded-lg border-4 border-board bg-board text-chalk shadow-[0_0_0_2px_var(--color-rule)] [--focus-ring:var(--color-led)]">
      <div className="flex justify-between border-b border-rule px-4 py-2.5 text-mist sm:px-6">
        <h2 className="font-semibold">Latest uploads</h2>
        <span aria-hidden="true">Runs for</span>
      </div>
      <ul>
        {videos.map((video, index) => (
          <li
            key={video.id}
            className="board-row border-b border-rule last:border-b-0"
            style={{ "--row": index } as React.CSSProperties}
          >
            <a
              href={video.url}
              target="_blank"
              rel="noopener noreferrer"
              className="led grid grid-cols-[1fr_auto] items-center gap-4 px-4 py-3 text-lg leading-tight hover:bg-led hover:text-board focus-visible:-outline-offset-3 sm:grid-cols-[5rem_1fr_auto] sm:px-6 sm:text-2xl"
            >
              <span className="hidden sm:block">
                {video.isShort ? "Short" : "Video"}
              </span>
              <span className="line-clamp-2 sm:line-clamp-1">
                {displayTitle(video.title)}
              </span>
              <span className="tabular-nums">{formatDuration(video.duration)}</span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
