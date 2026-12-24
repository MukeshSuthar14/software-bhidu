import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { MobileMenu } from "@/components/MobileMenu";
import { NavLinks, NavList } from "@/components/NavLinks";
import { SocialLinks } from "@/components/SocialLinks";
import { ThemeToggle } from "@/components/ThemeToggle";
import { LOGO_SRC } from "@/lib/site";

export function Navbar() {
  const navigation = (
    <nav aria-label="Main navigation">
      <Suspense fallback={<NavList />}>
        <NavLinks />
      </Suspense>
    </nav>
  );

  return (
    <header className="sticky top-0 z-40 border-b border-rule bg-page">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2.5 text-xl font-extrabold tracking-tight hover:text-accent">
          <Image src={LOGO_SRC} alt="" width={36} height={36} loading="eager" className="size-9 object-contain" />
          <span className="pt-1">software.bhidu</span>
        </Link>
        <div className="flex items-center">
          <div className="hidden items-center gap-4 md:flex lg:gap-6">
            {navigation}
            <SocialLinks />
          </div>
          <ThemeToggle />
          <MobileMenu>
            {navigation}
            <div className="mt-3 border-t border-rule pt-3">
              <SocialLinks showLabels />
            </div>
          </MobileMenu>
        </div>
      </div>
    </header>
  );
}
