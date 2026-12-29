"use client";

import { useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore } from "react";
import { Person, type Act } from "@/components/bhidu/Person";
import { WeatherLayer } from "@/components/sky/CityMap";
import { useSky } from "@/components/sky/useSky";
import { getBhidu, getServerBhidu, setBhidu, subscribeBhidu } from "@/lib/bhiduPlace";
import type { Weather } from "@/lib/sky";

const LINES: Record<Weather, string> = {
  clear: "Dhoop mast hai. Chal, ek API fix karte hain.",
  cloudy: "Badal aa gaye. Apna cloud bill bhi dekh le.",
  rain: "Baarish hai. Chhata le, aur backup bhi le.",
  storm: "Toofan hai, bilkul traffic spike jaisa.",
  fog: "Kohra hai. Bina logs ke kuch nahi dikhta.",
  snow: "Itni thand ki API bhi freeze. Chai pi.",
  heat: "Garmi hai. Server ko cache ki chhaon de.",
  dust: "Aandhi hai. Requests ko queue mein bitha.",
  leaves: "Patte gir rahe hain. Purane logs bhi gira de.",
  petals: "Basant aa gaya. Naya branch ugaa.",
};

const STARS = [[12, 12], [26, 30], [8, 44], [82, 10], [92, 34], [70, 6], [40, 5], [88, 56], [15, 64], [55, 3]];

/** Each tap plays the next one. The first few also play on their own, one after another. */
const ACTS: Act[] = ["wave", "chai", "code", "watch", "coffee", "dance", "jump", "shock", "faint"];
const AUTO_ACTS = 6;
const ACT_MS = 9_000;

interface DriverCardProps {
  /** On Home there is one Bhidu, who leaves this card for the corner when the visitor scrolls down */
  isHome?: boolean;
}

/** Bhidu at the window. The sky behind and what they wear follow the weather. */
export function DriverCard({ isHome = false }: DriverCardProps) {
  const sky = useSky();
  const [actIndex, setActIndex] = useState(0);
  const card = useRef<HTMLDivElement>(null);
  const bhidu = useSyncExternalStore(subscribeBhidu, getBhidu, getServerBhidu);
  const isOut = isHome && bhidu.place !== "card";
  const isInSkit = isHome && bhidu.isInSkit;
  const roast = isHome && !isOut ? bhidu.roast : null;

  const isPaused = (sky?.isStill ?? true) || isOut || isInSkit || roast !== null;
  useEffect(() => {
    if (isPaused) return;
    const timer = setTimeout(() => setActIndex((actIndex + 1) % AUTO_ACTS), ACT_MS);
    return () => clearTimeout(timer);
  }, [actIndex, isPaused]);

  // Next.js keeps Home in the DOM after leaving it, but does run this cleanup
  useLayoutEffect(() => {
    if (!isHome) return;
    setBhidu({ card: card.current });
    return () => setBhidu({ card: null });
  }, [isHome]);

  let line = "Tera driver. Chai saath mein.";
  if (isOut) line = "Bhidu neeche gaya hai. Upar scroll kar, jet se aayega.";
  else if (sky?.weather === "clear" && sky.phase === "night") line = "Raat ki deploy? Bhidu jaag raha hai.";
  else if (sky?.weather === "clear" && sky.phase === "dusk") line = "Shaam ho gayi. Friday hai toh deploy mat kar.";
  else if (sky) line = LINES[sky.weather];

  return (
    <div ref={card} lang="hi-Latn" className="relative">
      <div className="ride-in w-full overflow-hidden rounded-[28px] bg-panel shadow-ride [--delay:120ms]">
        <div className="window relative overflow-hidden px-7 pt-20 pb-3">
          <svg aria-hidden="true" viewBox="0 0 100 70" preserveAspectRatio="none" className="stars absolute inset-0 size-full">
            {STARS.map(([x, y], index) => (
              <path key={x} d={`M${x} ${y}h0`} style={{ animationDelay: `${index * -0.7}s` }} />
            ))}
          </svg>
          <span aria-hidden="true" className="sun-or-moon" />
          <WeatherLayer />
          <button
            type="button"
            disabled={isOut || isInSkit}
            data-out={isOut || undefined}
            data-skit={isInSkit || undefined}
            onClick={() => setActIndex((actIndex + 1) % ACTS.length)}
            aria-label="Bhidu, in an orange kurta and sunglasses. Tap for the next move"
            className="card-bhidu relative mx-auto block cursor-pointer"
          >
            <Person act={roast?.act ?? ACTS[actIndex]} isTalking={roast !== null} className="h-72 w-auto" />
          </button>
        </div>
        <div className="px-6 pt-4 pb-5">
          <p className="text-2xl font-bold">Bhidu</p>
          <p className="min-h-14 text-lg leading-snug text-mist">{line}</p>
        </div>
      </div>
    </div>
  );
}
