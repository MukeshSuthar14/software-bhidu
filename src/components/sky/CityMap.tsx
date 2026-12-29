import { Particles } from "@/components/sky/Particles";

/** Zero-length strokes: with round caps they stay round dots however the map stretches. */
const LAMPS = "M18 11h0M18 36h0M18 66h0M42 11h0M42 36h0M42 66h0M42 92h0M66 11h0M66 36h0M66 66h0M66 92h0M80 11h0M80 60h0M80 92h0M8 22h0M30 22h0M54 22h0M92 22h0M8 50h0M30 50h0M92 50h0M8 82h0M30 82h0M54 82h0M92 82h0";
const WINDOWS = "M5 29h0M8 42h0M25 28h0M28 28h0M25 42h0M33 40h0M36 40h0M23 58h0M26 58h0M36 74h0M47 30h0M50 30h0M47 40h0M58 28h0M61 28h0M61 42h0M58 42h0M71 14h0M74 14h0M73 30h0M73 42h0M71 58h0M74 74h0M86 28h0M86 40h0M89 40h0M96 30h0M86 58h0M96 60h0M86 74h0M96 74h0M24 92h0M36 92h0M50 92h0M57 92h0M73 92h0M88 92h0M96 92h0M24 74h0M6 60h0M10 70h0M13 60h0";
const TREES = "M47 58h0M52 61h0M58 57h0M61 63h0M48 68h0M55 71h0M60 74h0M50 75h0M91 5h0M96 9h0M92 14h0M97 16h0M4 88h0M9 91h0M4 96h0M12 96h0M13 87h0";

/** Bhidu's ride on Home. The home-ride keyframes in globals.css follow the same points. */
export const HOME_ROUTE = [18, 82, 18, 50, 80, 50, 80, 22];

export function routePath(points: number[]) {
  let path = `M${points[0]} ${points[1]}`;
  for (let i = 2; i < points.length; i += 2) path += `L${points[i]} ${points[i + 1]}`;
  return path;
}

/** The orange Chalo car, seen from the side */
export function ChaloCar({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 64 44" className={`h-11 w-16 overflow-visible ${className}`}>
      <path d="M59 24 100 14V38L59 30Z" className="headlight" />
      <g className="car-body">
        <path d="M6 30V20L16 18 23 7H44L53 18 59 21V32H6Z" fill="#ffb400" stroke="#17131f" strokeWidth="3" strokeLinejoin="round" />
        <path d="M21 18 26 11H33V18ZM37 11H42L47 18H37Z" fill="#fff" />
      </g>
      {[18, 47].map((x) => (
        <g key={x} className="car-wheel">
          <circle cx={x} cy="33" r="7" fill="#17131f" />
          <path d={`M${x - 3} 33h6M${x} 30v6`} stroke="#fff" strokeWidth="2" />
        </g>
      ))}
    </svg>
  );
}

const TRAFFIC = [
  { kind: "bus", road: "row", at: 50, seconds: 19, delay: -3 },
  { kind: "auto", road: "row", at: 22, seconds: 23, delay: -14 },
  { kind: "car", road: "row-back", at: 82, seconds: 17, delay: -8 },
  { kind: "auto", road: "column", at: 18, seconds: 15, delay: -5 },
  { kind: "car", road: "column-back", at: 66, seconds: 13, delay: -9 },
  { kind: "car", road: "column", at: 80, seconds: 18, delay: -1 },
];

function Vehicle({ kind }: { kind: string }) {
  const length = kind === "bus" ? 44 : 28;
  const body = { bus: "#e23d3d", auto: "#1f9e63", car: "#3a78d8" }[kind];
  return (
    <svg viewBox={`0 0 ${length} 14`} width={length} height="14" className="block overflow-visible">
      <path d={`M${length - 2} 3 ${length + 34} -6V20L${length - 2} 11Z`} className="headlight" />
      <rect width={length} height="14" rx="4" fill={body} />
      <rect x="4" y="2" width={length - 13} height="10" rx="2" fill={kind === "auto" ? "#ffc928" : "#fff"} opacity={kind === "auto" ? 1 : 0.35} />
      <rect x={length - 8} y="2" width="4" height="10" rx="1" fill="#17131f" />
    </svg>
  );
}

function Cloud({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 200 90" className={`cloud ${className}`}>
      <path d="M40 84a30 30 0 0 1-3-60A48 48 0 0 1 126 22a34 34 0 0 1 36 62Z" />
    </svg>
  );
}

/** Clouds, fog, haze and lightning, all switched on by <html data-weather> in globals.css. */
export function WeatherLayer() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="weather-shade" />
      <Cloud className="cloud-a" />
      <Cloud className="cloud-b" />
      <Cloud className="cloud-c" />
      <div className="fog-bank fog-a" />
      <div className="fog-bank fog-b" />
      <Particles />
      <div className="lightning" />
    </div>
  );
}

interface CityMapProps {
  /** Points as x, y pairs in percent; drawn as the booked route */
  route?: number[];
  hasTraffic?: boolean;
  /** Sends the Chalo car around HOME_ROUTE */
  hasCar?: boolean;
}

/** The living city behind every page header. Fills its positioned parent. */
export function CityMap({ route, hasTraffic = true, hasCar = false }: CityMapProps) {
  return (
    <div aria-hidden="true" className="city-map absolute inset-0 overflow-hidden">
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 size-full">
        <path d="M0 0H100V100H0Z" className="map-land" />
        <path d="M44 53H64V79H44ZM88 0H100V20H88ZM0 84H16V100H0Z" className="map-park" />
        <path d="M0 4C20 0 24 14 40 10S70 4 100 14V-2H0Z" className="map-water" />
        <g fill="none" className="map-fixed">
          <path d="M4 1.5C14 0 22 6 34 6S60 2 86 7" className="map-waves" />
          <path d={TREES} className="map-trees" />
          <path d={WINDOWS} className="map-windows" />
          <path d="M18 0V100M66 0V100M0 50H100M0 82H100" strokeWidth="20" className="map-road" />
          <path d="M42 0V100M80 0V100M0 22H100" strokeWidth="14" className="map-road" />
          <path d="M0 36 42 22M66 66H100M42 66H18M30 82V100M54 22V50M92 50V82" strokeWidth="8" className="map-road" />
          <path d={LAMPS} className="map-glow" />
          <path d={LAMPS} className="map-lamps" />
          {route && (
            <g className="map-booked">
              <path d={routePath(route)} strokeWidth="9" strokeLinejoin="round" className="map-route" />
              <path d={routePath(route)} strokeWidth="2.5" className="map-route-flow" />
            </g>
          )}
        </g>
      </svg>
      {hasTraffic &&
        TRAFFIC.map(({ kind, road, at, seconds, delay }) => (
          <span
            key={`${road}-${at}`}
            className={`traffic traffic-${road}`}
            style={{ "--at": at, animationDuration: `${seconds}s`, animationDelay: `${delay}s` } as React.CSSProperties}
          >
            <Vehicle kind={kind} />
          </span>
        ))}
      {hasCar && (
        <span className="home-car">
          <ChaloCar />
        </span>
      )}
      <WeatherLayer />
    </div>
  );
}
