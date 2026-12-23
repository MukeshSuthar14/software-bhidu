import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { VideoCard } from "@/components/VideoCard";
import { getSeriesBySlug } from "@/data/series";
import { getAllVideos } from "@/lib/youtube";

interface SeriesPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: SeriesPageProps): Promise<Metadata> {
  const { slug } = await params;
  const series = getSeriesBySlug(slug);
  if (!series) {
    return { title: "Series Not Found" };
  }
  return {
    title: series.title,
    description: series.description,
  };
}

export default async function SeriesPage({ params }: SeriesPageProps) {
  const { slug } = await params;
  const series = getSeriesBySlug(slug);

  if (!series) {
    notFound();
  }

  const { videos } = await getAllVideos();
  const videoMap = new Map(videos.map((v) => [v.id, v]));
  const orderedVideos = series.videoIds
    .map((id) => videoMap.get(id))
    .filter((v): v is NonNullable<typeof v> => Boolean(v));

  return (
    <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <div className="mb-8">
        <p className="font-terminal text-xs uppercase tracking-wider text-zinc-500">
          Series
        </p>
        <h1 className="font-terminal mt-1 text-2xl font-bold text-[#A3E635] sm:text-3xl">
          &gt; {series.title}
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-zinc-400">
          {series.description}
        </p>
      </div>

      {orderedVideos.length === 0 ? (
        <p className="text-sm text-zinc-400">
          No matching videos found for this series yet.
        </p>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {orderedVideos.map((video, index) => (
            <div key={video.id} className="space-y-2">
              <span className="font-terminal text-xs text-zinc-500">
                Episode {String(index + 1).padStart(2, "0")}
              </span>
              <VideoCard video={video} />
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
