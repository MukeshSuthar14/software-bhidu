export const CHEER_EVENT = "bhidu-cheer";

/** Tells the corner Bhidu that the visitor just got something right or wrong. */
export function cheer(isRight: boolean) {
  window.dispatchEvent(new CustomEvent(CHEER_EVENT, { detail: isRight }));
}
