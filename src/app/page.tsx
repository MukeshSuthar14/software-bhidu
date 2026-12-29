import Link from "next/link";
import { Hero } from "@/components/Hero";
import { SampleNotice } from "@/components/SampleNotice";
import { SeriesCard } from "@/components/SeriesCard";
import { Sheet } from "@/components/Sheet";
import { SlowApiPath } from "@/components/SlowApiPath";
import { VideoCard } from "@/components/VideoCard";
import { SERIES_LIST } from "@/data/series";
import { INSTAGRAM_URL, LOGO_SRC, SITE_ALIASES, SITE_NAME, SITE_URL, YOUTUBE_URL } from "@/lib/site";
import { getAllVideos } from "@/lib/youtube";

const SECTION_ITEMS = 4;

const STRUCTURED_DATA = JSON.stringify({
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "WebSite", name: SITE_NAME, alternateName: SITE_ALIASES, url: SITE_URL },
    {
      "@type": "Organization",
      name: SITE_NAME,
      alternateName: SITE_ALIASES,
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
      <Hero />

      {shorts.length > 0 && (
        <Sheet>
          <SectionHead title="Chhoti ride: shorts" href="/shorts" link="See all shorts" />
          {isSample && (
            <div className="-mt-6 mb-6">
              <SampleNotice />
            </div>
          )}
          <div className="grid grid-cols-2 gap-x-4 gap-y-9 sm:gap-x-6 lg:grid-cols-4">
            {shorts.map((video) => (
              <VideoCard key={video.id} video={video} />
            ))}
          </div>
        </Sheet>
      )}

      {longVideos.length > 0 && (
        <Sheet>
          <SectionHead title="Lambi ride: videos" href="/videos" link="See all videos" />
          <div className="grid gap-x-7 gap-y-9 sm:grid-cols-2">
            {longVideos.map((video) => (
              <VideoCard key={video.id} video={video} />
            ))}
          </div>
        </Sheet>
      )}

      <Sheet id="series" tone="sky">
        <h2 className="display mb-7 text-4xl sm:text-[2.7rem]">Poori trip: series</h2>
        <div className="grid gap-6 md:grid-cols-3">
          {SERIES_LIST.map((series) => (
            <SeriesCard key={series.slug} series={series} />
          ))}
        </div>
      </Sheet>

      <Sheet>
        <h2 className="display text-4xl sm:text-[2.7rem]">Fix a slow API in 5 stops</h2>
        <p className="mt-3 mb-10 max-w-2xl text-lg text-mist">
          When an endpoint is slow, work through these in order.
        </p>
        <SlowApiPath />
        <Link href="/checklist" className="btn btn-brand mt-10">
          Open the Slow API checklist
        </Link>
      </Sheet>
    </>
  );
}

function SectionHead({ title, href, link }: { title: string; href: string; link: string }) {
  return (
    <div className="mb-7 flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
      <h2 className="display text-4xl sm:text-[2.7rem]">{title}</h2>
      <Link href={href} className="text-link text-lg font-semibold text-accent">
        {link}
      </Link>
    </div>
  );
}
