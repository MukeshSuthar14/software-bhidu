"use client";

import { usePathname } from "next/navigation";
import { useCallback, useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { Person } from "@/components/bhidu/Person";
import { SKITS, type Skit } from "@/components/bhidu/Skits";
import { Traveller, type Spot } from "@/components/bhidu/Traveller";
import { useSky } from "@/components/sky/useSky";
import {
  PAGE_ROASTS, PHASE_ROASTS, RIGHT_LINES, ROASTS, WEATHER_ROASTS, WRONG_LINES, type Roast,
} from "@/data/roasts";
import { CARD_PAGES, getBhidu, getServerBhidu, setBhidu, subscribeBhidu } from "@/lib/bhiduPlace";
import { CHEER_EVENT } from "@/lib/cheer";
import { INSTAGRAM_URL, YOUTUBE_URL } from "@/lib/site";

const FIRST_ROAST_MS = 7_000;
const ROAST_EVERY_MS = 30_000;
const TALK_MS = 7_500;
const REACT_MS = 3_800;
/** Every second turn is a full-screen skit, the others are roasts */
const SKIT_EVERY = 2;

/** On pages with a card, Bhidu jumps out when their head reaches the header, and flies back once half of them would show */
const LEAVE_TOP = 72;
const RETURN_TOP = -80;

const QUIET_KEY = "bhidu-quiet";
const QUIET_EVENT = "bhidu-quiet-change";

function subscribeQuiet(callback: () => void) {
  window.addEventListener(QUIET_EVENT, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(QUIET_EVENT, callback);
    window.removeEventListener("storage", callback);
  };
}

function readQuiet() {
  try {
    return localStorage.getItem(QUIET_KEY) === "1";
  } catch {
    return false;
  }
}

function saveQuiet(isQuiet: boolean) {
  try {
    if (isQuiet) localStorage.setItem(QUIET_KEY, "1");
    else localStorage.removeItem(QUIET_KEY);
  } catch {
    return; // Storage is blocked, so Bhidu keeps talking.
  }
  window.dispatchEvent(new Event(QUIET_EVENT));
}

const pick = <T,>(list: T[]) => list[Math.floor(Math.random() * list.length)];

function shuffle<T>(list: T[]) {
  const deck = [...list];
  for (let i = deck.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [deck[i], deck[j]] = [deck[j], deck[i]];
  }
  return deck;
}

function spotOf({ left, width, bottom, height }: DOMRect): Spot {
  return { x: left + width / 2, y: bottom, height };
}

const personIn = (card: HTMLElement) => card.querySelector(".person")!.getBoundingClientRect();

/** Bhidu in the corner of every page, or in the card at the top of Home and About: roasts on a timer, on tap, and after each docs answer. */
export function BhiduBuddy() {
  const pathname = usePathname();
  const sky = useSky();
  const isQuiet = useSyncExternalStore(subscribeQuiet, readQuiet, () => true);
  const [roast, setRoast] = useState<Roast | null>(null);
  const [skit, setSkit] = useState<Skit | null>(null);
  const [from, setFrom] = useState<Spot | null>(null);

  const bhidu = useSyncExternalStore(subscribeBhidu, getBhidu, getServerBhidu);
  const place = CARD_PAGES.includes(pathname) ? bhidu.place : "corner";
  const { card } = bhidu;
  const corner = useRef<HTMLButtonElement>(null);
  const scrollDirection = useRef(0);

  const endTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const isHeld = useRef(false);
  const turns = useRef(0);
  const lastLine = useRef("");
  /** Skits still to play, so none repeats until all have been seen */
  const deck = useRef<Skit[]>([]);

  const isStill = sky?.isStill ?? true;
  const phase = sky?.phase;
  const weather = sky?.weather;

  const say = useCallback((next: Roast) => {
    lastLine.current = next.line;
    setSkit(null);
    setRoast(next);
    clearTimeout(endTimer.current);
    // Stay while the visitor is pointing at the bubble or tabbing through it
    endTimer.current = setTimeout(function end() {
      if (isHeld.current) endTimer.current = setTimeout(end, 1_000);
      else setRoast(null);
    }, next.isBrief ? REACT_MS : TALK_MS);
  }, []);

  const roastNow = useCallback(() => {
    const page = Object.keys(PAGE_ROASTS).find((path) => pathname.startsWith(path));
    const special = [
      ...(page ? PAGE_ROASTS[page] : []),
      weather && WEATHER_ROASTS[weather],
      phase && PHASE_ROASTS[phase],
    ].filter((option) => option !== undefined);
    const isFresh = ({ line }: Roast) => line !== lastLine.current;
    const fresh = special.filter(isFresh);
    // Half the time, joke about this page or this weather
    say(pick(fresh.length > 0 && Math.random() < 0.5 ? fresh : ROASTS.filter(isFresh)));
  }, [pathname, phase, weather, say]);

  const takeTurn = useCallback(() => {
    turns.current += 1;
    if (isStill || turns.current % SKIT_EVERY !== 0) {
      roastNow();
      return;
    }
    if (deck.current.length === 0) deck.current = shuffle(SKITS);
    const next = deck.current.pop()!;
    clearTimeout(endTimer.current);
    setRoast(null);
    setSkit(next);
    endTimer.current = setTimeout(() => setSkit(null), next.ms);
  }, [isStill, roastNow]);

  useEffect(() => {
    if (isQuiet || isStill) return;
    function onTimer() {
      const { card, place } = getBhidu();
      const isTravelling = card !== null && (place === "jump" || place === "jet");
      if (!document.hidden && !isHeld.current && !isTravelling) takeTurn();
    }
    let every: ReturnType<typeof setInterval>;
    const first = setTimeout(() => {
      onTimer();
      every = setInterval(onTimer, ROAST_EVERY_MS);
    }, FIRST_ROAST_MS);
    return () => {
      clearTimeout(first);
      clearInterval(every);
    };
  }, [isQuiet, isStill, takeTurn]);

  useEffect(() => {
    function react(event: Event) {
      const isRight = (event as CustomEvent<boolean>).detail;
      say({ line: pick(isRight ? RIGHT_LINES : WRONG_LINES), act: isRight ? "dance" : "shock", isBrief: true });
    }
    window.addEventListener(CHEER_EVENT, react);
    return () => window.removeEventListener(CHEER_EVENT, react);
  }, [say]);

  useEffect(() => () => clearTimeout(endTimer.current), []);

  // The hero card shows the same Bhidu, so it needs to know what they are up to
  useLayoutEffect(() => {
    setBhidu({ roast, isInSkit: skit !== null });
  }, [roast, skit]);

  /** Sends Bhidu to the other place when the visitor has scrolled far enough */
  const followScroll = useCallback(() => {
    const { card, place, isInSkit } = getBhidu();
    if (!card) return;
    const person = personIn(card);
    const isLeaving = place === "card" && scrollDirection.current > 0 && person.top < LEAVE_TOP;
    const isReturning = place === "corner" && scrollDirection.current < 0 && person.top > RETURN_TOP;
    if (!isLeaving && !isReturning) return;

    // Already off in a skit, or animation is off: just turn up in the new place
    if (isInSkit || document.documentElement.dataset.motion === "off") {
      setBhidu({ place: isLeaving ? "corner" : "card" });
      return;
    }
    const start = spotOf(isLeaving ? person : corner.current!.getBoundingClientRect());
    // After a long, fast scroll the card is far above the screen, so drop in from the top edge
    setFrom({
      ...start,
      y: Math.max(0, start.y),
      // The box of a leaning Bhidu is taller than they are
      height: isLeaving ? start.height : corner.current!.offsetHeight,
    });
    clearTimeout(endTimer.current);
    isHeld.current = false;
    setRoast(null);
    setBhidu({ place: isLeaving ? "jump" : "jet" });
  }, []);

  useLayoutEffect(() => {
    if (!card) return;
    let lastY = window.scrollY;
    scrollDirection.current = 0;
    setBhidu({ place: personIn(card).top < LEAVE_TOP ? "corner" : "card" });
    function onScroll() {
      const change = window.scrollY - lastY;
      if (Math.abs(change) < 2) return;
      lastY = window.scrollY;
      scrollDirection.current = Math.sign(change);
      followScroll();
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [card, followScroll]);

  function getTarget(): Spot {
    if (place === "jet" && card) return spotOf(personIn(card));
    // Offsets ignore the peeking position, so Bhidu lands in full view first
    const { offsetLeft, offsetTop, offsetWidth, offsetHeight } = corner.current!;
    return { x: offsetLeft + offsetWidth / 2, y: offsetTop + offsetHeight, height: offsetHeight };
  }

  function arrive() {
    setBhidu({ place: place === "jet" ? "card" : "corner" });
    followScroll(); // The visitor may have turned around meanwhile
  }

  const isSeated = place === "card" && card !== null;
  const bubble = roast && (
    <div
      lang="hi-Latn"
      data-brief={roast.isBrief || undefined}
      data-seated={isSeated || undefined}
      data-links={roast.hasLinks || undefined}
      className="buddy-bubble rounded-3xl bg-panel p-4 text-chalk shadow-ride"
      onPointerEnter={() => { isHeld.current = true; }}
      onPointerLeave={() => { isHeld.current = false; }}
      onFocus={() => { isHeld.current = true; }}
      onBlur={() => { isHeld.current = false; }}
    >
      <p className="text-lg leading-snug font-bold">{roast.line}</p>
      {roast.hasLinks && (
        <div className="mt-3 flex flex-wrap gap-2">
          <a href={`${YOUTUBE_URL}?sub_confirmation=1`} target="_blank" rel="noopener noreferrer" className="btn btn-brand min-h-11 px-4">
            Subscribe
          </a>
          <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="btn min-h-11 px-4">
            Follow
          </a>
        </div>
      )}
      {!roast.isBrief && (
        <button
          type="button"
          onClick={() => {
            isHeld.current = false;
            saveQuiet(!isQuiet);
            setRoast(null);
          }}
          className="mt-1 -mb-2 flex min-h-11 cursor-pointer items-center text-mist underline underline-offset-4"
        >
          {isQuiet ? "Phir se bolna shuru kar" : "Chup ho ja, bhidu"}
        </button>
      )}
    </div>
  );

  return (
    <aside aria-label="Bhidu" lang="hi-Latn" className="buddy" data-awake={roast !== null || undefined} data-away={skit !== null || undefined} data-place={place}>
      {isSeated ? createPortal(bubble, card) : bubble}
      <button
        ref={corner}
        type="button"
        onClick={takeTurn}
        aria-label="Get roasted by Bhidu"
        title="Roast kar"
        className="buddy-person cursor-pointer"
      >
        <Person act={roast?.act} isTalking={roast !== null} className="h-full w-auto -scale-x-100" />
      </button>

      {from && card && (place === "jump" || place === "jet") && (
        <Traveller key={place} by={place} from={from} getTarget={getTarget} onArrive={arrive} />
      )}
      {skit && <div key={skit.id} className="skit">{skit.scene}</div>}
    </aside>
  );
}
