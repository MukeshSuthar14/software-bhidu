import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About",
  description: "About software.bhidu — backend tips in reels and shorts.",
};

export default function AboutPage() {
  const instagramUrl =
    process.env.NEXT_PUBLIC_INSTAGRAM_URL || "https://instagram.com/software.bhidu";
  const youtubeUrl =
    process.env.NEXT_PUBLIC_YOUTUBE_URL || "https://youtube.com/@software_bhidu";

  return (
    <section className="mx-auto max-w-3xl space-y-8 px-4 py-12 sm:px-6">
      <div>
        <h1 className="font-terminal text-2xl font-bold text-[#A3E635] sm:text-3xl">
          &gt; About software.bhidu
        </h1>
        <p className="mt-4 text-base leading-relaxed text-zinc-300">
          Hey, I&apos;m Bhidu. I break down backend engineering—databases,
          caching, APIs, queues, and production debugging—into short, practical
          reels and videos without the fluff.
        </p>
      </div>

      <div className="rounded-xl border border-zinc-800 bg-zinc-950 p-6">
        <h2 className="font-terminal text-lg font-bold text-zinc-100">
          &gt; Connect
        </h2>
        <div className="mt-4 flex flex-wrap gap-3">
          <a
            href={instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-md bg-[#A3E635] px-4 py-2 font-terminal text-sm font-bold text-[#0B0B0B] transition-opacity hover:opacity-90"
          >
            Instagram
          </a>
          <a
            href={youtubeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-md border border-zinc-700 px-4 py-2 font-terminal text-sm text-zinc-200 transition-colors hover:border-[#A3E635] hover:text-[#A3E635]"
          >
            YouTube
          </a>
          <Link
            href="/checklist"
            className="rounded-md border border-zinc-700 px-4 py-2 font-terminal text-sm text-zinc-200 transition-colors hover:border-[#A3E635] hover:text-[#A3E635]"
          >
            Slow API Checklist
          </Link>
        </div>
      </div>
    </section>
  );
}
