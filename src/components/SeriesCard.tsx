import Link from "next/link";
import { ChaloCar } from "@/components/sky/CityMap";
import type { SeriesConfig } from "@/types/video";

/** A series as a trip: start, destination, and a car on its way. */
export function SeriesCard({ series }: { series: SeriesConfig }) {
  return (
    <Link
      href={`/series/${series.slug}`}
      className="pull-up group flex flex-col rounded-3xl bg-panel p-6"
    >
      <h3 className="text-2xl leading-tight font-bold underline-offset-4 group-hover:underline">{series.title}</h3>
      <span aria-hidden="true" className="relative mt-auto flex items-center pt-14 pb-5">
        <span className="size-4 rounded-full bg-chalk" />
        <span className="h-1.5 flex-1 bg-chalk" />
        <span className="size-4 bg-brand" />
        <span className="trip-car absolute bottom-6 left-0">
          <ChaloCar />
        </span>
      </span>
      <span className="text-lg text-mist">{series.videoIds.length} stops</span>
    </Link>
  );
}
