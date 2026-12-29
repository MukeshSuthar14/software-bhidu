import type { Metadata } from "next";
import Link from "next/link";
import { DocsMap } from "@/components/docs/DocsMap";
import { TopicArt } from "@/components/docs/TopicArt";
import { Sheet } from "@/components/Sheet";
import { DOC_TOPICS } from "@/data/docs";
import { docVideoUrl } from "@/lib/docVideo";

export const metadata: Metadata = {
  title: "Docs",
  description:
    "Playable backend docs in Hinglish: system design, API mistakes, backend tips, protocols, AI and cloud, with games and visuals.",
};

// Only plain data crosses to the client; the games load on their own topic page.
const MAP_TOPICS = DOC_TOPICS.map(({ slug, title, entries }) => ({
  slug,
  title,
  stops: entries.map((entry) => ({
    id: entry.id,
    title: entry.title,
    isGame: Boolean(entry.isGame),
    rule: entry.rule,
    videoUrl: docVideoUrl(entry.videos[0]),
  })),
}));

export default function DocsPage() {
  return (
    <>
      <h1 className="sr-only">Docs you can play</h1>
      <DocsMap topics={MAP_TOPICS} />
      <Sheet>
        <h2 className="display mb-7 text-4xl sm:text-[2.7rem]">All topics</h2>
        <ul className="grid gap-x-7 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {DOC_TOPICS.map((topic) => (
            <li key={topic.slug} className="pull-up">
              <Link href={`/docs/${topic.slug}`} className="group block">
                <TopicArt slug={topic.slug} />
                <h3 className="mt-4 text-2xl leading-tight font-bold underline-offset-4 group-hover:underline">
                  {topic.title}
                </h3>
                <p lang="hi-Latn" className="mt-1 text-lg leading-snug text-mist">{topic.description}</p>
              </Link>
            </li>
          ))}
        </ul>
      </Sheet>
    </>
  );
}
