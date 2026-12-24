"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV_LINKS = [
  { href: "/videos", label: "Videos" },
  { href: "/shorts", label: "Shorts" },
  { href: "/series/slow-api", label: "Slow API" },
  { href: "/checklist", label: "Checklist" },
  { href: "/about", label: "About" },
];

export function NavLinks() {
  return <NavList pathname={usePathname()} />;
}

export function NavList({ pathname }: { pathname?: string }) {
  return (
    <ul className="flex flex-col md:flex-row md:gap-x-5 lg:gap-x-7">
      {NAV_LINKS.map(({ href, label }) => {
        const isActive = pathname === href;
        return (
          <li key={href}>
            <Link
              href={href}
              aria-current={isActive ? "page" : undefined}
              className={`flex min-h-12 items-center text-xl font-semibold hover:text-accent md:min-h-11 md:pt-1 md:text-base ${
                isActive ? "text-accent" : ""
              }`}
            >
              {label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
