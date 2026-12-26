import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import avatar from "@/assets/logo-avatar.png";
import { NavLinks, NavList } from "@/components/NavLinks";
import { ThemeToggle } from "@/components/ThemeToggle";

export function Navbar() {
  return (
    <header className="lime-field sticky top-0 z-40 border-b-2 border-board">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center px-4 pt-2 sm:gap-x-5 sm:px-6 sm:py-2">
        <Link href="/" className="mr-auto flex items-center gap-2.5 text-xl font-extrabold tracking-tight">
          <Image src={avatar} alt="" width={40} height={40} className="size-10" />
          software.bhidu
        </Link>
        <nav aria-label="Main navigation" className="order-last w-full text-[0.95rem] sm:order-none sm:w-auto sm:text-base">
          <Suspense fallback={<NavList />}>
            <NavLinks />
          </Suspense>
        </nav>
        <ThemeToggle />
      </div>
    </header>
  );
}
