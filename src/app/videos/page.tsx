import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { Sheet } from "@/components/Sheet";
import { SampleNotice } from "@/components/SampleNotice";
import { VideoCard } from "@/components/VideoCard";
import { getAllVideos } from "@/lib/youtube";

export const metadata: Metadata = {
  title: "Videos",
  description: "Full-length backend engineering, system design, and AI engineering breakdowns from Software Bhidu.",
};

export default async function VideosPage() {
  const { videos, isSample } = await getAllVideos();
  const longVideos = videos.filter((v) => !v.isShort);

  return (
    <>
      <PageHeader title="Videos" description="Deep dives into databases, APIs, system design, and production bugs — bina boring theory.">
        {isSample && <SampleNotice />}
      </PageHeader>

      <Sheet>
        {longVideos.length === 0 ? (
          <p className="text-lg text-mist">No full-length videos yet. New ones appear here as soon as they are uploaded.</p>
        ) : (
          <div className="grid gap-x-7 gap-y-10 sm:grid-cols-2">
            {longVideos.map((video) => (
              <VideoCard key={video.id} video={video} />
            ))}
          </div>
        )}
      </Sheet>
    </>
  );
}
