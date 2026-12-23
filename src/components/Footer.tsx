import Link from "next/link";
import { INSTAGRAM_URL, YOUTUBE_URL } from "@/lib/site";

export function Footer() {
  return (
    <footer className="mt-12 border-t border-rule bg-panel">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-12 sm:px-6 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="display text-4xl sm:text-5xl">Next one&apos;s coming, bhidu.</p>
          <p className="mt-3 text-lg text-mist">
            Desi backend, system design, and prod debugging — short, punchy, zero fluff.
          </p>
        </div>
        <ul className="flex flex-wrap gap-x-7 gap-y-3 text-lg font-semibold">
          <li>
            <a href={YOUTUBE_URL} target="_blank" rel="noopener noreferrer" className="text-link">
              YouTube
            </a>
          </li>
          <li>
            <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="text-link">
              Instagram
            </a>
          </li>
          <li>
            <Link href="/about" className="text-link">
              About Bhidu
            </Link>
          </li>
        </ul>
      </div>
    </footer>
  );
}
