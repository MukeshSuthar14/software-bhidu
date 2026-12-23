import Link from "next/link";

export function Footer() {
  const instagramUrl =
    process.env.NEXT_PUBLIC_INSTAGRAM_URL || "https://instagram.com/software.bhidu";
  const youtubeUrl =
    process.env.NEXT_PUBLIC_YOUTUBE_URL || "https://youtube.com/@software_bhidu";

  return (
    <footer className="border-t border-zinc-800/80 bg-[#0B0B0B] py-8 text-sm text-zinc-400">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 sm:flex-row sm:items-center sm:px-6">
        <div>
          <p className="font-terminal font-semibold text-zinc-200">
            software.bhidu
          </p>
          <p className="text-xs text-zinc-500">Backend made simple.</p>
        </div>
        <div className="flex flex-wrap items-center gap-5 text-xs sm:text-sm">
          <a
            href={instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-[#A3E635]"
          >
            Instagram
          </a>
          <a
            href={youtubeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-[#A3E635]"
          >
            YouTube
          </a>
          <Link href="/checklist" className="transition-colors hover:text-[#A3E635]">
            Slow API Checklist
          </Link>
        </div>
      </div>
    </footer>
  );
}
