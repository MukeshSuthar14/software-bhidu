import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import Loading from "@/app/loading";
import { PageHeader } from "@/components/PageHeader";
import { Sheet } from "@/components/Sheet";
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

// The boundary keeps `params` out of the App Shell that all series links share.
export default function SeriesPage({ params }: SeriesPageProps) {
  return (
    <Suspense fallback={<Loading />}>
      <Series params={params} />
    </Suspense>
  );
}

async function Series({ params }: SeriesPageProps) {
  const { slug } = await params;
  const series = getSeriesBySlug(slug);

  if (!series) {
    notFound();
  }

  const { videos, isSample } = await getAllVideos();
  const episodes = getSeriesVideos(series, videos);

  return (
    <>
      <PageHeader title={series.title} description={series.description}>
        {isSample && <SampleNotice />}
      </PageHeader>

      <Sheet>
        {episodes.length === 0 ? (
          <p className="text-lg text-mist">
            No episodes yet. They appear here once they are added to the series.
          </p>
        ) : (
          <SeriesRoute videos={episodes} showDescriptions />
        )}
      </Sheet>
    </>
  );
}
