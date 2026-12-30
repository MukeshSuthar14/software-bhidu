import type { Roast } from "@/data/roasts";

/**
 * Pages with a DriverCard, where Bhidu starts in the card instead of the corner.
 * "/index" is the home page too: Vercel uses that path when it regenerates the page's HTML.
 */
export const CARD_PAGES = ["/", "/index", "/about"];

/** Where Bhidu is on those pages: in the card, in the corner, or on the way between them */
export type Place = "card" | "corner" | "jump" | "jet";

interface BhiduState {
  place: Place;
  /** The card on the page on screen. Null when that page has none. */
  card: HTMLElement | null;
  roast: Roast | null;
  isInSkit: boolean;
}

const INITIAL: BhiduState = { place: "card", card: null, roast: null, isInSkit: false };
let state = INITIAL;
const listeners = new Set<() => void>();

export function setBhidu(change: Partial<BhiduState>) {
  state = { ...state, ...change };
  listeners.forEach((listener) => listener());
}

export const getBhidu = () => state;
export const getServerBhidu = () => INITIAL;

export function subscribeBhidu(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}
