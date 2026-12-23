import type { Metadata } from "next";
import { VideoCard } from "@/components/VideoCard";
import { getAllVideos } from "@/lib/youtube";

export const metadata: Metadata = {
  title: "Videos",
  description: "Long-form backend engineering tutorials from software.bhidu.",
};

export default async function VideosPage() {
  const { videos, isSample } = await getAllVideos();
  const longVideos = videos.filter((v) => !v.isShort);

  return (
    <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <div className="mb-8">
        <h1 className="font-terminal text-2xl font-bold text-[#A3E635] sm:text-3xl">
          &gt; Videos
        </h1>
        <p className="mt-2 text-sm text-zinc-400">
          Deep-dive backend tutorials and architecture breakdowns.
        </p>
        {isSample && (
          <p className="mt-1 text-xs text-zinc-500">
            Showing sample data (no YOUTUBE_API_KEY configured).
          </p>
        )}
      </div>

      {longVideos.length === 0 ? (
        <p className="text-sm text-zinc-400">No long videos found yet.</p>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {longVideos.map((video) => (
            <VideoCard key={video.id} video={video} />
          ))}
        </div>
      )}
    </section>
  );
}
