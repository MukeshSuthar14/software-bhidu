import Image from "next/image";
import Link from "next/link";
import { IndicatorBoard } from "@/components/IndicatorBoard";
import type { VideoItem } from "@/types/video";

export function Hero({ latest }: { latest: VideoItem[] }) {
  return (
    <section className="bg-linear-to-b from-lime from-[calc(100%-7rem)] to-night to-[calc(100%-7rem)]">
      <div className="mx-auto max-w-6xl px-4 pt-10 sm:px-6 sm:pt-14">
        <div className="lime-field flex items-end justify-between gap-8">
          <div>
            <h1 className="display flex flex-wrap items-baseline gap-x-[0.3em] text-[clamp(4rem,10.5vw,8.25rem)]">
              <span>Dekh Bhidu</span>
              <span lang="hi">देख भिडू</span>
            </h1>
            <div className="mt-5 flex flex-col gap-6 pb-10 lg:flex-row lg:items-center lg:gap-12">
              <p className="max-w-lg text-xl leading-snug font-medium sm:text-2xl">
                Backend &amp; System Design — bina boring theory. Databases, APIs,
                protocols, and AI engineering explained with desi metaphors.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link href="/shorts" className="btn btn-ink">
                  Watch shorts
                </Link>
                <Link href="/videos" className="btn">
                  Watch videos
                </Link>
              </div>
            </div>
          </div>
          {process.env.HAS_LOGO && (
            <Image
              src="/logo.png"
              alt="Bhidu, the software.bhidu character"
              width={224}
              height={224}
              className="hidden shrink-0 object-contain lg:block"
            />
          )}
        </div>
        <IndicatorBoard videos={latest} />
      </div>
    </section>
  );
}
