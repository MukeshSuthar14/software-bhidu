import Link from "next/link";

const NAV_LINKS = [
  { href: "/videos", label: "Videos" },
  { href: "/shorts", label: "Shorts" },
  { href: "/series/slow-api", label: "Slow API" },
  { href: "/checklist", label: "Checklist" },
  { href: "/about", label: "About" },
];

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-zinc-800/80 bg-[#0B0B0B]/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link
          href="/"
          className="font-terminal text-sm font-bold tracking-tight text-[#A3E635] sm:text-base"
        >
          &gt; software.bhidu_
        </Link>
        <nav
          aria-label="Main navigation"
          className="flex flex-wrap items-center gap-3 text-xs text-zinc-300 sm:gap-5 sm:text-sm"
        >
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="transition-colors hover:text-[#A3E635]"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
