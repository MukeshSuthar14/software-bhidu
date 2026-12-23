import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { SampleNotice } from "@/components/SampleNotice";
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
    <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      <PageHeader title="Videos" description="Longer breakdowns of databases, APIs and architecture.">
        {isSample && <SampleNotice />}
      </PageHeader>

      {longVideos.length === 0 ? (
        <p className="text-lg text-mist">No full-length videos yet. New ones appear here as soon as they are uploaded.</p>
      ) : (
        <div className="grid gap-x-5 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
          {longVideos.map((video) => (
            <VideoCard key={video.id} video={video} />
          ))}
        </div>
      )}
    </section>
  );
}
