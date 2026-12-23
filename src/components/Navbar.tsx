import Link from "next/link";
import { Suspense } from "react";
import { NavLinks, NavList } from "@/components/NavLinks";

export function Navbar() {
  return (
    <header className="lime-field sticky top-0 z-40 border-b-2 border-board">
      <div className="mx-auto flex max-w-6xl flex-col px-4 pt-2 sm:flex-row sm:items-center sm:justify-between sm:px-6 sm:py-2">
        <Link href="/" className="text-xl font-extrabold tracking-tight">
          software.bhidu
        </Link>
        <nav aria-label="Main navigation" className="text-[0.95rem] sm:text-base">
          <Suspense fallback={<NavList />}>
            <NavLinks />
          </Suspense>
        </nav>
      </div>
    </header>
  );
}
