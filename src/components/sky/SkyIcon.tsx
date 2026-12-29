import type { Phase, Weather } from "@/lib/sky";

const SUN = "M12 2v2m0 16v2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M2 12h2m16 0h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8Z";
const MOON = "M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z";
const CLOUD = "M7 15a4 4 0 0 1-.4-8A5.5 5.5 0 0 1 17 7.5 3.8 3.8 0 0 1 17 15Z";

const ICONS: Record<Weather, string> = {
  clear: SUN,
  cloudy: "M7 18.5a4.5 4.5 0 0 1-.4-9A6 6 0 0 1 18 10a4.3 4.3 0 0 1-.5 8.5Z",
  rain: `${CLOUD}M8 18.5 7 21.5m5-3-1 3m5-3-1 3`,
  storm: `${CLOUD}M13 13l-3 4.5h4L11 22`,
  fog: "M3 7h12M8 11h13M3 15h14M9 19h11",
  snow: "M12 2v20M3.3 7l17.4 10M20.7 7 3.3 17M9.5 4 12 6.5 14.5 4m-5 16 2.5-2.5 2.5 2.5",
  heat: "M12 3a2.5 2.5 0 0 0-2.5 2.5v8.2a4.5 4.5 0 1 0 5 0V5.5A2.5 2.5 0 0 0 12 3Zm0 6v8",
  dust: "M3 9h11a3 3 0 1 0-3-3M3 13h15a3 3 0 1 1-3 3M3 17h6a2 2 0 1 1-2 2",
  leaves: "M5 19C5 9 10 4 20 4c0 10-5 15-13 13M5 21c1-5 4-9 9-11",
  petals: "M12 9.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5Zm0 0c-3-3-2-7 0-7s3 4 0 7Zm2.4 1.8c1.9-3.8 6-4.1 6.6-2.200s-2.7 4-6.6 2.900Zm-.9 2.700c4.2.6 5.7 4.5 4 5.600s-4.8-1.7-4.7-5.200Zm-3 0c.1 3.5-3.1 6.3-4.7 5.200s-.2-5 4-5.600Zm-.9-2c-3.9 1.1-7.2-1-6.6-2.900s4.7-1.6 6.6 2.200Z",
};

export function SkyIcon({ weather, phase }: { weather: Weather; phase?: Phase }) {
  const path = weather === "clear" && phase === "night" ? MOON : ICONS[weather];
  return (
    <svg
      aria-hidden="true" viewBox="0 0 24 24" className="size-6 shrink-0"
      fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
    >
      <path d={path} />
    </svg>
  );
}
