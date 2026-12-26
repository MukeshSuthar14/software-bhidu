import Image from "next/image";
import Link from "next/link";
import logo from "@/assets/logo.png";
import { IndicatorBoard } from "@/components/IndicatorBoard";
import type { VideoItem } from "@/types/video";

export function Hero({ latest }: { latest: VideoItem[] }) {
  return (
    <section className="bg-linear-to-b from-lime from-[calc(100%-7rem)] to-night to-[calc(100%-7rem)]">
      <div className="mx-auto max-w-6xl px-4 pt-10 sm:px-6 sm:pt-14">
        <div className="lime-field grid grid-cols-[1fr_auto] gap-x-4 lg:gap-x-10">
          <h1 className="display col-span-2 flex flex-wrap items-baseline gap-x-[0.3em] text-[clamp(4rem,10.5vw,8.25rem)] lg:col-span-1">
            <span>Dekh Bhidu</span>
            <span lang="hi">देख भिडू</span>
          </h1>
          <p className="col-span-2 mt-5 max-w-xl text-xl leading-snug font-medium sm:text-2xl lg:col-span-1">
            Backend &amp; System Design — bina boring theory. Databases, APIs,
            protocols, and AI engineering explained with desi metaphors.
          </p>
          <div className="flex flex-wrap content-start gap-3 pt-7 pb-10">
            <Link href="/shorts" className="btn btn-ink">
              Watch shorts
            </Link>
            <Link href="/videos" className="btn">
              Watch videos
            </Link>
          </div>
          <Image
            src={logo}
            alt="Bhidu, the software.bhidu character"
            sizes="(max-width: 640px) 144px, (max-width: 1024px) 208px, 352px"
            className="w-36 self-end sm:w-52 lg:col-start-2 lg:row-span-3 lg:row-start-1 lg:w-88"
          />
        </div>
        <IndicatorBoard videos={latest} />
      </div>
    </section>
  );
}
