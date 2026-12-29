import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import Loading from "@/app/loading";
import { Board } from "@/components/docs/Board";
import { PageHeader } from "@/components/PageHeader";
import { DOC_TOPICS, getDocTopic } from "@/data/docs";
import { docVideoUrl } from "@/lib/docVideo";

interface DocTopicPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return DOC_TOPICS.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: DocTopicPageProps): Promise<Metadata> {
  const { slug } = await params;
  const topic = getDocTopic(slug);
  if (!topic) {
    return { title: "Doc Not Found" };
  }
  return {
    title: `${topic.title} Docs`,
    description: topic.description,
  };
}

// The boundary keeps `params` out of the App Shell that all topic links share.
export default function DocTopicPage({ params }: DocTopicPageProps) {
  return (
    <Suspense fallback={<Loading />}>
      <DocTopic params={params} />
    </Suspense>
  );
}

async function DocTopic({ params }: DocTopicPageProps) {
  const { slug } = await params;
  const topic = getDocTopic(slug);

  if (!topic) {
    notFound();
  }

  const nextTopic = DOC_TOPICS[(DOC_TOPICS.indexOf(topic) + 1) % DOC_TOPICS.length];

  return (
    <>
      <PageHeader title={topic.title} description={topic.description} />
      <div className="mx-auto max-w-6xl px-4 pb-10 sm:px-6 lg:grid lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-8">
        <nav aria-label="Docs" className="mb-8 lg:mb-0">
          <ul className="flex flex-wrap gap-x-6 rounded-[28px] bg-panel px-6 py-4 shadow-ride lg:sticky lg:top-24 lg:block">
            <li>
              <Link href="/docs" className="flex min-h-11 items-center text-lg text-mist hover:text-accent">
                All docs
              </Link>
            </li>
            {DOC_TOPICS.map((other) => (
              <li key={other.slug}>
                <Link
                  href={`/docs/${other.slug}`}
                  aria-current={other === topic ? "page" : undefined}
                  className={`flex min-h-11 items-center text-lg leading-tight hover:text-accent ${
                    other === topic ? "font-bold text-accent" : "font-medium"
                  }`}
                >
                  {other.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <article lang="hi-Latn">
          <div className="space-y-8">
            {topic.entries.map((entry) => (
              <section key={entry.id} id={entry.id} className="scroll-mt-4 rounded-[28px] bg-panel p-5 shadow-ride sm:p-8">
                <h2 className="display text-3xl sm:text-[2.6rem]">{entry.title}</h2>
                <p className="mt-3 mb-6 max-w-2xl text-lg text-mist sm:text-xl">{entry.intro}</p>
                {entry.solve && (
                  <>
                    <Board>{entry.solve}</Board>
                    <h3 className="mt-8 mb-4 text-2xl font-bold">Ab fark dekh</h3>
                  </>
                )}
                <Board>{entry.visual}</Board>
                <p className="mt-6 max-w-2xl text-xl leading-snug font-semibold sm:text-2xl">
                  <span className="text-accent">Rule:</span> {entry.rule}
                </p>
                <ul className="mt-4 flex flex-wrap gap-x-7">
                  {entry.videos.map((video) => (
                    <li key={video.id}>
                      <a
                        href={docVideoUrl(video)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex min-h-11 items-center gap-2 text-lg font-semibold hover:text-accent"
                      >
                        <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" className="size-5 shrink-0 text-accent">
                          <path d="M6 4v16l14-8z" />
                        </svg>
                        <span className="text-link">{video.label}</span>
                        <span className="font-normal text-mist">{video.isShort ? "Short" : "Video"}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>

          <div lang="en" className="mt-8 flex flex-wrap gap-3 rounded-[28px] bg-panel p-5 shadow-ride sm:p-8">
            <Link href={`/docs/${nextTopic.slug}`} className="btn btn-brand">
              Next: {nextTopic.title}
            </Link>
            {topic.seriesSlug && (
              <Link href={`/series/${topic.seriesSlug}`} className="btn">
                Watch the series
              </Link>
            )}
          </div>
        </article>
      </div>
    </>
  );
}
