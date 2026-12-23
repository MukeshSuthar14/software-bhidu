import type { Metadata } from "next";
import { VideoCard } from "@/components/VideoCard";
import { getAllVideos } from "@/lib/youtube";

export const metadata: Metadata = {
  title: "Shorts",
  description: "Quick backend tips in 9:16 reels and shorts.",
};

export default async function ShortsPage() {
  const { videos, isSample } = await getAllVideos();
  const shorts = videos.filter((v) => v.isShort);

  return (
    <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <div className="mb-8">
        <h1 className="font-terminal text-2xl font-bold text-[#A3E635] sm:text-3xl">
          &gt; Shorts &amp; Reels
        </h1>
        <p className="mt-2 text-sm text-zinc-400">
          Bite-sized backend tips in under 60 seconds.
        </p>
        {isSample && (
          <p className="mt-1 text-xs text-zinc-500">
            Showing sample data (no YOUTUBE_API_KEY configured).
          </p>
        )}
      </div>

      {shorts.length === 0 ? (
        <p className="text-sm text-zinc-400">No shorts found yet.</p>
      ) : (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {shorts.map((video) => (
            <VideoCard key={video.id} video={video} variant="short" />
          ))}
        </div>
      )}
    </section>
  );
}
