import Link from "next/link";
import { Hero } from "@/components/Hero";
import { LatestUploads } from "@/components/LatestUploads";
import { SlowApiPath } from "@/components/SlowApiPath";
import { getAllVideos } from "@/lib/youtube";

export default async function HomePage() {
  const { videos, isSample } = await getAllVideos();

  return (
    <>
      <Hero />
      <div className="mx-auto max-w-6xl space-y-20 px-4 pb-12 sm:space-y-28 sm:px-6">
        <LatestUploads videos={videos} isSample={isSample} />
        <section>
          <h2 className="display text-4xl sm:text-6xl">Fix a slow API in 5 steps</h2>
          <p className="mt-4 mb-10 max-w-2xl text-lg text-mist">
            When an endpoint is slow, work through these in order.
          </p>
          <SlowApiPath />
          <Link href="/series/slow-api" className="btn btn-primary mt-10">
            Open the Slow API series
          </Link>
        </section>
      </div>
    </>
  );
}
