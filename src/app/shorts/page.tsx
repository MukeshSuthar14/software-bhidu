import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { SampleNotice } from "@/components/SampleNotice";
import { VideoCard } from "@/components/VideoCard";
import { getAllVideos } from "@/lib/youtube";

export const metadata: Metadata = {
  title: "Shorts",
  description: "Quick backend, protocol, and system design tips in 9:16 reels and shorts.",
};

export default async function ShortsPage() {
  const { videos, isSample } = await getAllVideos();
  const shorts = videos.filter((v) => v.isShort);

  return (
    <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      <PageHeader title="Shorts" description="One backend or protocol tip at a time, each under 60 seconds — seedha point pe.">
        {isSample && <SampleNotice />}
      </PageHeader>

      {shorts.length === 0 ? (
        <p className="text-lg text-mist">No shorts yet. New ones appear here as soon as they are uploaded.</p>
      ) : (
        <div className="grid grid-cols-2 gap-x-4 gap-y-9 sm:grid-cols-3 lg:grid-cols-4">
          {shorts.map((video) => (
            <VideoCard key={video.id} video={video} variant="short" />
          ))}
        </div>
      )}
    </section>
  );
}
