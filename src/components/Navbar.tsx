import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import avatar from "@/assets/logo-avatar.png";
import { MobileMenu } from "@/components/MobileMenu";
import { NavLinks, NavList } from "@/components/NavLinks";
import { SocialLinks } from "@/components/SocialLinks";
import { ThemeToggle } from "@/components/ThemeToggle";

export function Navbar() {
  const navigation = (
    <nav aria-label="Main navigation">
      <Suspense fallback={<NavList />}>
        <NavLinks />
      </Suspense>
    </nav>
  );

  return (
    <header className="lime-field sticky top-0 z-40 border-b-2 border-board">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2.5 text-xl font-extrabold tracking-tight">
          <Image src={avatar} alt="" width={40} height={40} loading="eager" className="size-10" />
          software.bhidu
        </Link>
        <div className="flex items-center gap-1">
          <div className="hidden items-center gap-4 md:flex lg:gap-6">
            {navigation}
            <div className="hidden lg:block">
              <SocialLinks />
            </div>
          </div>
          <ThemeToggle />
          <MobileMenu>
            {navigation}
            <div className="mt-3 border-t-2 border-board pt-3">
              <SocialLinks showLabels />
            </div>
          </MobileMenu>
        </div>
      </div>
    </header>
  );
}
