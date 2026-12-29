import { useLayoutEffect, useRef } from "react";
import { Person } from "@/components/bhidu/Person";

/** Where Bhidu stands: the middle of the feet, and the height, in screen pixels */
export interface Spot {
  x: number;
  y: number;
  height: number;
}

interface TravellerProps {
  by: "jump" | "jet";
  from: Spot;
  /** Read on every frame, because the card moves while the visitor scrolls */
  getTarget: () => Spot;
  onArrive: () => void;
}

const JUMP_MS = 1_150;
const JET_MS = 1_500;

const clamp = (value: number) => Math.min(1, Math.max(0, value));
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const ease = (t: number) => t * t * (3 - 2 * t);

/** Crouch, somersault down, land with a squash. Bhidu faces right in the card and left in the corner. */
function jumpPose(progress: number, from: Spot, to: Spot) {
  const crouch = clamp(progress / 0.18);
  const air = clamp((progress - 0.18) / 0.66);
  const landing = clamp((progress - 0.84) / 0.16);
  return {
    x: mix(from.x, to.x, air),
    y: mix(from.y, to.y, air * air) - 280 * air * (1 - air),
    height: mix(from.height, to.height, air),
    facing: air < 0.5 ? 1 : -1, // Turns while upside down, so the flip is hard to notice
    squash: 1 - 0.2 * Math.sin(Math.PI * crouch) - 0.28 * Math.sin(Math.PI * landing),
    spin: 360 * ease(air),
  };
}

/** Rattle on the ground, then a wobbly flight up into the card */
function jetPose(progress: number, from: Spot, to: Spot) {
  const start = clamp(progress / 0.16);
  const air = ease(clamp((progress - 0.16) / 0.84));
  const rattle = start < 1 ? 3 * Math.sin(progress * 260) : 0;
  return {
    x: mix(from.x, to.x, air) + rattle + 26 * Math.sin(air * Math.PI * 3) * (1 - air),
    y: mix(from.y, to.y, air) - 50 * Math.sin(Math.PI * air),
    height: mix(from.height, to.height, air),
    facing: start < 1 ? -1 : 1,
    squash: 1,
    spin: 11 * Math.sin(air * Math.PI * 3) * (1 - air),
  };
}

/** The Bhidu seen between the hero card and the corner */
export function Traveller({ by, from, getTarget, onArrive }: TravellerProps) {
  const root = useRef<HTMLDivElement>(null);
  const latest = useRef({ getTarget, onArrive });
  useLayoutEffect(() => {
    latest.current = { getTarget, onArrive };
  });

  useLayoutEffect(() => {
    const element = root.current!;
    const baseHeight = element.offsetHeight;
    const baseWidth = element.offsetWidth;
    const startedAt = performance.now();
    let frame = 0;

    function draw(now: number) {
      const progress = clamp((now - startedAt) / (by === "jump" ? JUMP_MS : JET_MS));
      const pose = (by === "jump" ? jumpPose : jetPose)(progress, from, latest.current.getTarget());
      const scale = pose.height / baseHeight;
      element.style.transform =
        `translate(${pose.x - baseWidth / 2}px, ${pose.y - baseHeight}px) scale(${scale * pose.facing}, ${scale * pose.squash})`;
      element.style.setProperty("--spin", `${pose.spin}deg`);
      if (progress < 1) frame = requestAnimationFrame(draw);
      else latest.current.onArrive();
    }

    draw(startedAt);
    return () => cancelAnimationFrame(frame);
  }, [by, from]);

  return (
    <div ref={root} aria-hidden="true" data-by={by} className="traveller">
      <div className="traveller-body">
        {by === "jet" && <Jetpack />}
        <Person act={by === "jet" ? "hang" : "shock"} className="relative h-full w-auto" />
      </div>
    </div>
  );
}

/** Drawn on the same 620 by 1000 grid as <Person>, behind them */
function Jetpack() {
  return (
    <svg viewBox="0 0 620 1000" className="absolute inset-0 size-full overflow-visible">
      {[70, 526].map((x) => (
        <g key={x} transform={`translate(${x} 0)`}>
          <g className="jet-smoke" fill="#fff">
            <circle cx="-14" cy="860" r="34" />
            <circle cx="18" cy="880" r="42" />
            <circle cx="0" cy="850" r="28" />
          </g>
          <g className="jet-flame">
            <path d="M-38 744q38 250 76 0Z" fill="#ff5a1f" />
            <path d="M-20 744q20 150 40 0Z" fill="#ffd23f" />
          </g>
          <path d="M-30 700h60l16 48h-92Z" fill="#17131f" />
          <path d="M-46 480q0-76 46-96 46 20 46 96v224h-92Z" fill="#e23d3d" />
          <path d="M-46 540h92v44h-92Z" fill="#fff" />
        </g>
      ))}
      <path d="M70 520h456" stroke="#17131f" strokeWidth="40" />
    </svg>
  );
}
