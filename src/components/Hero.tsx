import Link from "next/link";
import { HeroTerminal } from "@/components/HeroTerminal";

export function Hero() {
  return (
    <section className="mx-auto grid max-w-6xl items-center gap-7 px-4 pt-7 pb-12 sm:px-6 sm:pt-10 sm:pb-16 lg:pb-10 lg:min-h-[min(calc(100svh-13rem),40rem)] lg:grid-cols-2 lg:gap-14">
      <div>
        <h1>
          <span className="display block text-[clamp(3.75rem,9vw,7.5rem)]">
            Dekh <span className="text-accent">Bhidu</span>
          </span>{" "}
          <span lang="hi" className="mt-1 block text-2xl font-semibold text-mist sm:text-3xl">
            देख भिडू
          </span>{" "}
          <span className="mt-3 block max-w-lg text-xl leading-snug font-semibold sm:mt-5 sm:text-3xl">
            Backend &amp; System Design in Hinglish
          </span>
        </h1>
        <p className="mt-2 max-w-lg text-lg leading-snug sm:text-2xl">
          Bina boring theory. Databases, APIs, protocols, and AI engineering
          explained with desi metaphors.
        </p>
        <div className="mt-5 flex flex-wrap gap-3 sm:mt-7">
          <Link href="/shorts" className="btn btn-primary">
            Watch shorts
          </Link>
          <Link href="/checklist" className="btn">
            Slow API checklist
          </Link>
        </div>
      </div>
      <HeroTerminal />
    </section>
  );
}
