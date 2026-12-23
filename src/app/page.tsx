import Link from "next/link";
import { Hero } from "@/components/Hero";
import { SampleNotice } from "@/components/SampleNotice";
import { SeriesRoute } from "@/components/SeriesRoute";
import { VideoCard } from "@/components/VideoCard";
import { getSeriesVideos, SERIES_LIST } from "@/data/series";
import { getAllVideos } from "@/lib/youtube";

const BOARD_ROWS = 4;
const SECTION_ITEMS = 3;

export default async function HomePage() {
  const { videos, isSample } = await getAllVideos();
  const shorts = videos.filter((v) => v.isShort).slice(0, SECTION_ITEMS);
  const longVideos = videos.filter((v) => !v.isShort).slice(0, SECTION_ITEMS);

  return (
    <>
      <Hero latest={videos.slice(0, BOARD_ROWS)} />

      <div className="mx-auto max-w-6xl space-y-20 px-4 pt-4 pb-12 sm:space-y-28 sm:px-6">
        {isSample && <SampleNotice />}

        {shorts.length > 0 && (
          <section className="grid gap-8 lg:grid-cols-[1fr_2fr] lg:gap-14">
            <div>
              <h2 className="display text-4xl sm:text-6xl">
                Fast: one tip, under a minute
              </h2>
              <Link href="/shorts" className="text-link mt-6 inline-block text-lg font-semibold text-lime">
                See all shorts
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-4 max-sm:[&>:nth-child(3)]:hidden sm:grid-cols-3 sm:gap-5">
              {shorts.map((video) => (
                <VideoCard key={video.id} video={video} variant="short" />
              ))}
            </div>
          </section>
        )}

        {SERIES_LIST.map((series) => {
          const episodes = getSeriesVideos(series, videos);
          if (episodes.length === 0) return null;
          return (
            <section key={series.slug} className="grid gap-10 lg:grid-cols-2 lg:gap-14">
              <div>
                <h2 className="display text-4xl sm:text-6xl">
                  The {series.title} line
                </h2>
                <p className="mt-4 max-w-md text-lg text-mist">{series.description}</p>
                <Link href={`/series/${series.slug}`} className="btn btn-lime mt-6">
                  Open the series
                </Link>
              </div>
              <SeriesRoute videos={episodes} />
            </section>
          );
        })}

        {longVideos.length > 0 && (
          <section>
            <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
              <h2 className="display text-4xl sm:text-6xl">Slow: the full breakdown</h2>
              <Link href="/videos" className="text-link text-lg font-semibold text-lime">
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
      </div>
    </>
  );
}
