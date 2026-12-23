import Link from "next/link";
import { Hero } from "@/components/Hero";
import { VideoCard } from "@/components/VideoCard";
import { SERIES_LIST } from "@/data/series";
import { getAllVideos } from "@/lib/youtube";

export default async function HomePage() {
  const { videos, isSample } = await getAllVideos();
  const latestSix = videos.slice(0, 6);

  const instagramUrl =
    process.env.NEXT_PUBLIC_INSTAGRAM_URL || "https://instagram.com/software.bhidu";
  const youtubeUrl =
    process.env.NEXT_PUBLIC_YOUTUBE_URL || "https://youtube.com/@software_bhidu";

  return (
    <div>
      <Hero />

      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="mb-6 flex items-center justify-between gap-4">
          <div>
            <h2 className="font-terminal text-xl font-bold text-zinc-100 sm:text-2xl">
              &gt; Latest Drops
            </h2>
            {isSample && (
              <p className="mt-1 text-xs text-zinc-500">
                Showing sample data (add YOUTUBE_API_KEY in .env.local for live
                videos).
              </p>
            )}
          </div>
          <Link
            href="/videos"
            className="font-terminal text-xs text-[#A3E635] hover:underline sm:text-sm"
          >
            All videos &rarr;
          </Link>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {latestSix.map((video) => (
            <VideoCard key={video.id} video={video} />
          ))}
        </div>
      </section>

      <section className="border-t border-zinc-800/80 bg-zinc-950/50 py-12">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 className="font-terminal mb-6 text-xl font-bold text-zinc-100 sm:text-2xl">
            &gt; Series
          </h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {SERIES_LIST.map((series) => (
              <Link
                key={series.slug}
                href={`/series/${series.slug}`}
                className="video-card rounded-xl border border-zinc-800 bg-[#0B0B0B] p-5"
              >
                <div className="flex items-center justify-between">
                  <h3 className="font-terminal text-lg font-bold text-[#A3E635]">
                    {series.title}
                  </h3>
                  <span className="font-terminal text-xs text-zinc-500">
                    {series.videoIds.length} episodes
                  </span>
                </div>
                <p className="mt-2 text-sm text-zinc-400">
                  {series.description}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-zinc-800/80 py-12">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 sm:flex-row sm:items-center sm:px-6">
          <div>
            <h2 className="font-terminal text-xl font-bold text-zinc-100">
              &gt; Follow software.bhidu
            </h2>
            <p className="mt-1 text-sm text-zinc-400">
              Daily backend tips in 60 seconds.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href={instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-md border border-zinc-700 px-4 py-2 font-terminal text-sm text-zinc-200 transition-colors hover:border-[#A3E635] hover:text-[#A3E635]"
            >
              Instagram
            </a>
            <a
              href={youtubeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-md bg-[#A3E635] px-4 py-2 font-terminal text-sm font-bold text-[#0B0B0B] transition-opacity hover:opacity-90"
            >
              YouTube
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
