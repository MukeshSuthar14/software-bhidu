import Link from "next/link";
import { Hero } from "@/components/Hero";
import { LatestUploads } from "@/components/LatestUploads";
import { SlowApiPath } from "@/components/SlowApiPath";
import { INSTAGRAM_URL, LOGO_SRC, SITE_NAME, SITE_URL, YOUTUBE_URL } from "@/lib/site";
import { getAllVideos } from "@/lib/youtube";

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

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: STRUCTURED_DATA }}
      />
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
