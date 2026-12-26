import Link from "next/link";
import { Hero } from "@/components/Hero";
import { SampleNotice } from "@/components/SampleNotice";
import { SlowApiPath } from "@/components/SlowApiPath";
import { VideoCard } from "@/components/VideoCard";
import { INSTAGRAM_URL, LOGO_SRC, SITE_NAME, SITE_URL, YOUTUBE_URL } from "@/lib/site";
import { getAllVideos } from "@/lib/youtube";

const BOARD_ROWS = 4;
const SECTION_ITEMS = 3;

const STRUCTURED_DATA = JSON.stringify({
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "WebSite", name: SITE_NAME, url: SITE_URL },
    {
      "@type": "Organization",
      name: SITE_NAME,
      url: SITE_URL,
      logo: `${SITE_URL}${LOGO_SRC}`,
      sameAs: [YOUTUBE_URL, INSTAGRAM_URL],
    },
  ],
}).replace(/</g, "\\u003c");

export default async function HomePage() {
  const { videos, isSample } = await getAllVideos();
  const shorts = videos.filter((v) => v.isShort).slice(0, SECTION_ITEMS);
  const longVideos = videos.filter((v) => !v.isShort).slice(0, SECTION_ITEMS);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: STRUCTURED_DATA }}
      />
      <Hero latest={videos.slice(0, BOARD_ROWS)} />

      <div className="mx-auto max-w-6xl space-y-20 px-4 pt-16 pb-12 sm:space-y-28 sm:px-6 sm:pt-24">
        {isSample && <SampleNotice />}

        {shorts.length > 0 && (
          <section className="grid gap-8 lg:grid-cols-[1fr_2fr] lg:gap-14">
            <div>
              <h2 className="display text-4xl sm:text-6xl">
                Fast: one tip, under a minute
              </h2>
              <Link href="/shorts" className="text-link mt-6 inline-block text-lg font-semibold text-accent">
                See all shorts
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-4 max-sm:[&>:nth-child(3)]:hidden sm:grid-cols-3 sm:gap-5">
              {shorts.map((video) => (
                <VideoCard key={video.id} video={video} />
              ))}
            </div>
          </section>
        )}

        {longVideos.length > 0 && (
          <section>
            <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
              <h2 className="display text-4xl sm:text-6xl">Slow: the full breakdown</h2>
              <Link href="/videos" className="text-link text-lg font-semibold text-accent">
                See all videos
              </Link>
            </div>
            <div className="grid gap-x-5 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
              {longVideos.map((video) => (
                <VideoCard key={video.id} video={video} />
              ))}
            </div>
          </section>
        )}

        <section>
          <h2 className="display text-4xl sm:text-6xl">Fix a slow API in 5 steps</h2>
          <p className="mt-4 mb-10 max-w-2xl text-lg text-mist">
            When an endpoint is slow, work through these in order.
          </p>
          <SlowApiPath />
          <div className="mt-10 flex flex-wrap gap-3">
            <Link href="/series/slow-api" className="btn btn-lime">
              Open the Slow API series
            </Link>
            <Link href="/checklist" className="btn">
              Slow API checklist
            </Link>
          </div>
        </section>
      </div>
    </>
  );
}
