"use client";

import { usePathname } from "next/navigation";

/**
 * Holds the one city map behind every page, and marks when the visitor is on Home.
 * This must go by the URL: Next.js keeps visited pages hidden in the DOM, so
 * a CSS check for Home content still matches after leaving Home.
 */
export function CityBackdrop({ children }: { children: React.ReactNode }) {
  return (
    <div className="city-backdrop" data-home={usePathname() === "/" || undefined}>
      {children}
    </div>
  );
}
