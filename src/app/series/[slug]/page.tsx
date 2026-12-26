import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/PageHeader";
import { SampleNotice } from "@/components/SampleNotice";
import { SeriesRoute } from "@/components/SeriesRoute";
import { getSeriesBySlug, getSeriesVideos, SERIES_LIST } from "@/data/series";
import { getAllVideos } from "@/lib/youtube";

interface SeriesPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return SERIES_LIST.map(({ slug }) => ({ slug }));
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

  const { videos, isSample } = await getAllVideos();
  const episodes = getSeriesVideos(series, videos);

  return (
    <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      <PageHeader title={series.title} description={series.description}>
        {isSample && <SampleNotice />}
      </PageHeader>

      {episodes.length === 0 ? (
        <p className="text-lg text-mist">
          No episodes yet. They appear here once they are added to the series.
        </p>
      ) : (
        <div className="max-w-4xl">
          <SeriesRoute videos={episodes} showDescriptions />
        </div>
      )}
    </section>
  );
}
