export type Phase = "dawn" | "day" | "dusk" | "night";
export type Season = "winter" | "spring" | "summer" | "monsoon" | "autumn";
export type Weather =
  | "clear" | "cloudy" | "rain" | "storm" | "fog"
  | "snow" | "heat" | "dust" | "leaves" | "petals";

/** What the visitor picked in the Mausam panel. A missing field means "follow the clock". */
export interface SkyChoice {
  phase?: Phase;
  weather?: Weather;
  still?: boolean;
}

export const SKY_STORAGE_KEY = "bhidu-sky";
export const SKY_EVENT = "bhidu-sky-change";

/**
 * Reads the visitor's clock and writes the sky to <html> as data attributes;
 * globals.css does the rest. The weather is a guess from the Indian season, not
 * a live forecast. It holds for three hours, and everyone sees the same one.
 *
 * This also runs as an inline script before first paint (see SKY_SCRIPT), so it
 * can't use anything declared outside its own body.
 */
export function applySky() {
  const root = document.documentElement;
  let choice: SkyChoice = {};
  try {
    choice = JSON.parse(localStorage.getItem("bhidu-sky") || "{}") || {};
  } catch {
    // Blocked or broken storage: follow the clock.
  }

  const now = new Date();
  const hour = now.getHours() + now.getMinutes() / 60;
  const monthDay = (now.getMonth() + 1) * 100 + now.getDate();

  let season: Season = "winter";
  if (monthDay >= 215 && monthDay < 401) season = "spring";
  else if (monthDay >= 401 && monthDay < 615) season = "summer";
  else if (monthDay >= 615 && monthDay < 1001) season = "monsoon";
  else if (monthDay >= 1001 && monthDay < 1201) season = "autumn";

  // Rough sunrise and sunset for western India
  const suns = { winter: [7, 18.2], spring: [6.7, 18.7], summer: [6, 19.2], monsoon: [6.2, 19], autumn: [6.6, 18.1] };
  const [sunrise, sunset] = suns[season];
  let phase: Phase = "night";
  if (hour >= sunrise - 0.5 && hour < sunrise + 1) phase = "dawn";
  else if (hour >= sunrise + 1 && hour < sunset - 1) phase = "day";
  else if (hour >= sunset - 1 && hour < sunset + 0.5) phase = "dusk";

  // Same date and same three hours give the same roll
  const seed = now.getFullYear() * 10000 + monthDay + Math.floor(hour / 3) * 0.13;
  const noise = Math.sin(seed) * 10000;
  const roll = noise - Math.floor(noise);
  const isMorning = hour >= 5 && hour < 10;
  const isHot = hour >= 10 && hour < 18;

  let weather: Weather = "clear";
  if (season === "winter") {
    if (isMorning) weather = roll < 0.65 ? "fog" : "clear";
    else if (roll < 0.35) weather = "snow";
    else if (roll < 0.5) weather = "cloudy";
  } else if (season === "spring") {
    if (roll < 0.6) weather = "petals";
    else if (roll < 0.75) weather = "cloudy";
  } else if (season === "summer") {
    if (roll < 0.2) weather = "dust";
    else if (isHot && roll < 0.8) weather = "heat";
  } else if (season === "monsoon") {
    if (roll < 0.55) weather = "rain";
    else if (roll < 0.75) weather = "storm";
    else weather = "cloudy";
  } else {
    if (roll < 0.55) weather = "leaves";
    else if (roll < 0.75) weather = "cloudy";
  }

  if (choice.phase) phase = choice.phase;
  if (choice.weather) {
    weather = choice.weather;
    // A picked weather brings its season along: rain means a green monsoon map
    const home: Partial<Record<Weather, Season>> = {
      rain: "monsoon", storm: "monsoon", fog: "winter", snow: "winter",
      heat: "summer", dust: "summer", leaves: "autumn", petals: "spring",
    };
    season = home[weather] || season;
  }

  // How far the sun (or the moon) has crossed the driver's window, 0 to 1
  const isNight = phase === "night";
  let arc = isNight
    ? ((hour - sunset + 24) % 24) / (24 - sunset + sunrise)
    : (hour - sunrise) / (sunset - sunrise);
  if (choice.phase) arc = { dawn: 0.08, day: 0.5, dusk: 0.92, night: 0.5 }[phase];

  const still = choice.still || matchMedia("(prefers-reduced-motion: reduce)").matches;
  const next: Record<string, string> = {
    phase, season, weather,
    theme: isNight ? "dark" : "light",
    motion: still ? "off" : "on",
  };
  // Only write what changed, so observers stay quiet on the minute tick
  for (const key in next) {
    if (root.dataset[key] !== next[key]) root.dataset[key] = next[key];
  }
  root.style.setProperty("--arc", Math.min(0.95, Math.max(0.05, arc)).toFixed(3));
}

export const SKY_SCRIPT = `(${applySky.toString()})()`;

export function readChoice(): SkyChoice {
  try {
    return JSON.parse(localStorage.getItem(SKY_STORAGE_KEY) || "{}") || {};
  } catch {
    return {};
  }
}
