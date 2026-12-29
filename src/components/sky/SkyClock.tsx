"use client";

import { useLayoutEffect } from "react";
import { applySky, SKY_EVENT } from "@/lib/sky";

const TICK_MS = 60_000;

/** Keeps the sky in step with the clock while the page stays open. */
export function SkyClock() {
  // The inline script in the root layout sets the sky before first paint.
  // React clears the attributes on dev remounts, so apply it again here.
  useLayoutEffect(() => {
    applySky();
    const timer = setInterval(applySky, TICK_MS);
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    motion.addEventListener("change", applySky);
    window.addEventListener("storage", applySky);
    window.addEventListener(SKY_EVENT, applySky);
    document.addEventListener("visibilitychange", applySky);
    return () => {
      clearInterval(timer);
      motion.removeEventListener("change", applySky);
      window.removeEventListener("storage", applySky);
      window.removeEventListener(SKY_EVENT, applySky);
      document.removeEventListener("visibilitychange", applySky);
    };
  }, []);

  return null;
}
