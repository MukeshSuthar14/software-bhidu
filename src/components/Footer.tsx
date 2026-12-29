import Link from "next/link";
import { SocialLinks } from "@/components/SocialLinks";

export function Footer() {
  return (
    <footer className="border-t border-rule bg-panel">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-12 sm:px-6 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="display text-4xl">Agli ride jaldi, bhidu.</p>
          <p className="mt-3 max-w-md text-lg text-mist">
            Software Bhidu: desi backend, system design, and prod debugging — short, punchy, zero fluff.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-x-6">
          <SocialLinks showLabels />
          <Link href="/checklist" className="flex min-h-11 items-center text-lg font-semibold hover:text-accent">
            Slow API checklist
          </Link>
          <Link href="/about" className="flex min-h-11 items-center text-lg font-semibold hover:text-accent">
            About Bhidu
          </Link>
        </div>
      </div>
    </footer>
  );
}
