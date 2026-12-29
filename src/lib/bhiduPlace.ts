import type { Roast } from "@/data/roasts";

/** Where Bhidu is on Home: in the hero card, in the corner, or on the way between them */
export type Place = "card" | "corner" | "jump" | "jet";

interface BhiduState {
  place: Place;
  /** Home's hero card. Null whenever Home is not the page on screen. */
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
