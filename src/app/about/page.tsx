import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { INSTAGRAM_URL, YOUTUBE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description: "About software.bhidu — backend tips in reels and shorts.",
};

export default function AboutPage() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      <PageHeader
        title="Hey, I'm Bhidu"
        description="I break down backend engineering into short, practical reels and videos, without the fluff. Databases, caching, APIs, queues and production debugging."
      />
      <div className="flex flex-wrap gap-3">
        <a href={YOUTUBE_URL} target="_blank" rel="noopener noreferrer" className="btn btn-lime">
          Watch on YouTube
        </a>
        <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="btn">
          Follow on Instagram
        </a>
        <Link href="/checklist" className="btn">
          Slow API checklist
        </Link>
      </div>
    </section>
  );
}
