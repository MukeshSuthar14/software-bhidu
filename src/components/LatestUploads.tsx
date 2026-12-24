import Link from "next/link";
import { SampleNotice } from "@/components/SampleNotice";
import { VideoCard } from "@/components/VideoCard";
import type { VideoItem } from "@/types/video";

const SPLIT_ITEMS = 3;
const SHORTS_ONLY_ITEMS = 4;

interface LatestUploadsProps {
  videos: VideoItem[];
  isSample: boolean;
}

export function LatestUploads({ videos, isSample }: LatestUploadsProps) {
  const allShorts = videos.filter((v) => v.isShort);
  const longVideos = videos.filter((v) => !v.isShort).slice(0, SPLIT_ITEMS);
  const isSplit = allShorts.length > 0 && longVideos.length > 0;
  const shorts = allShorts.slice(0, isSplit ? SPLIT_ITEMS : SHORTS_ONLY_ITEMS);

  return (
    <section>
      <h2 className="display text-4xl sm:text-6xl">Latest uploads</h2>
      {isSample && <SampleNotice />}
      <div className={`mt-6 grid gap-12 sm:mt-8 ${isSplit ? "lg:grid-cols-2" : ""}`}>
        {shorts.length > 0 && (
          <div>
            <div
              className={`grid grid-cols-2 gap-4 sm:gap-5 ${
                isSplit ? "max-sm:[&>:nth-child(3)]:hidden sm:grid-cols-3" : "sm:grid-cols-4"
              }`}
            >
              {shorts.map((video) => (
                <VideoCard key={video.id} video={video} />
              ))}
            </div>
            <Link href="/shorts" className="text-link mt-6 inline-block text-lg font-semibold text-accent">
              See all shorts
            </Link>
          </div>
        )}
        {longVideos.length > 0 && (
          <div>
            <div className={`grid gap-6 sm:gap-5 ${isSplit ? "" : "sm:grid-cols-3"}`}>
              {longVideos.map((video) => (
                <VideoCard key={video.id} video={video} layout={isSplit ? "row" : "stacked"} />
              ))}
            </div>
            <Link href="/videos" className="text-link mt-6 inline-block text-lg font-semibold text-accent">
              See all videos
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
