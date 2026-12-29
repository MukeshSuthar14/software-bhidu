"use client";

import { useSyncExternalStore } from "react";
import type { Phase, Season, Weather } from "@/lib/sky";

const ATTRIBUTES = ["data-phase", "data-season", "data-weather", "data-motion"];

function subscribe(callback: () => void) {
  const observer = new MutationObserver(callback);
  observer.observe(document.documentElement, { attributeFilter: ATTRIBUTES });
  return () => observer.disconnect();
}

function getSnapshot() {
  const { phase, season, weather, motion } = document.documentElement.dataset;
  return `${phase} ${season} ${weather} ${motion}`;
}

/** The current sky, or null while server-rendering, where the visitor's clock is unknown. */
export function useSky() {
  const snapshot = useSyncExternalStore(subscribe, getSnapshot, () => "");
  if (!snapshot) return null;
  const [phase, season, weather, motion] = snapshot.split(" ");
  return {
    phase: phase as Phase,
    season: season as Season,
    weather: weather as Weather,
    isStill: motion === "off",
  };
}
