"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV_LINKS = [
  { href: "/videos", label: "Videos" },
  { href: "/shorts", label: "Shorts" },
  { href: "/docs", label: "Docs" },
  { href: "/#series", label: "Series", section: "/series" },
  { href: "/checklist", label: "Checklist" },
  { href: "/about", label: "About" },
];

export function NavLinks() {
  return <NavList pathname={usePathname()} />;
}

export function NavList({ pathname }: { pathname?: string }) {
  return (
    <ul className="flex flex-col md:flex-row md:gap-x-5 lg:gap-x-7">
      {NAV_LINKS.map(({ href, label, section = href }) => {
        const isActive = pathname === section || pathname?.startsWith(`${section}/`);
        return (
          <li key={href}>
            <Link
              href={href}
              aria-current={isActive ? "page" : undefined}
              className={`flex min-h-12 items-center max-md:w-fit border-b-[3px] text-xl whitespace-nowrap md:min-h-11 md:text-base ${
                isActive
                  ? "border-brand font-bold"
                  : "border-transparent font-semibold md:hover:border-rule"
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
