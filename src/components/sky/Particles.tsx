"use client";

import { useEffect, useRef } from "react";
import { useSky } from "@/components/sky/useSky";
import type { Phase, Weather } from "@/lib/sky";

interface Particle {
  x: number;
  y: number;
  /** 0 to 1; nearer particles are bigger and faster */
  depth: number;
  /** Random start for swaying, spinning and flapping */
  turn: number;
  color: string;
}

type Kind = "rain" | "snow" | "flutter" | "dust" | "heat" | "birds";

interface Recipe {
  kind: Kind;
  /** Particles per 10,000 square pixels */
  density: number;
  colors: string[];
  /** Pixels per second at full depth */
  velocity: [x: number, y: number];
}

const MAX_PARTICLES = 420;

function getRecipe(weather: Weather, phase: Phase): Recipe | null {
  const isNight = phase === "night";
  const drops = isNight ? ["#a9c8ff"] : ["#3f6fae"];
  switch (weather) {
    case "rain":
      return { kind: "rain", density: 3, colors: drops, velocity: [-120, 760] };
    case "storm":
      return { kind: "rain", density: 5.5, colors: drops, velocity: [-340, 1050] };
    case "snow":
      return { kind: "snow", density: 2.6, colors: ["#ffffff"], velocity: [-14, 58] };
    case "leaves":
      return { kind: "flutter", density: 0.4, colors: ["#d9822b", "#b8451f", "#e0a526"], velocity: [-46, 62] };
    case "petals":
      return { kind: "flutter", density: 0.5, colors: ["#ff8fb1", "#ffc2d4", "#ffd36b"], velocity: [-34, 44] };
    case "dust":
      return { kind: "dust", density: 2, colors: ["#a8743a", "#c99a5b"], velocity: [-620, 26] };
    case "heat":
      return { kind: "heat", density: 0.16, colors: ["#ff7a1a"], velocity: [0, -30] };
    case "clear":
      return isNight ? null : { kind: "birds", density: 0.06, colors: ["#17131f"], velocity: [64, -8] };
    default:
      return null;
  }
}

function drawParticle(pen: CanvasRenderingContext2D, { kind, velocity }: Recipe, p: Particle, time: number) {
  const { x, y, depth, turn } = p;
  pen.strokeStyle = pen.fillStyle = p.color;
  pen.beginPath();
  if (kind === "rain") {
    // Every fourth drop is drawn where it lands, as a ripple on the road
    if (turn < 0.25) {
      const age = (time * 1.4 + turn * 40) % 1;
      pen.globalAlpha = (1 - age) * 0.6;
      pen.lineWidth = 1.5;
      pen.ellipse(x, y, 2 + age * 13, 1 + age * 6, 0, 0, Math.PI * 2);
    } else {
      pen.globalAlpha = 0.25 + depth * 0.5;
      pen.lineWidth = 1 + depth;
      pen.moveTo(x, y);
      pen.lineTo(x - velocity[0] * 0.024 * depth, y - velocity[1] * 0.024 * depth);
    }
    pen.stroke();
  } else if (kind === "snow") {
    pen.globalAlpha = 0.5 + depth * 0.5;
    pen.arc(x + Math.sin(time + turn * 9) * 12, y, 1 + depth * 3.2, 0, Math.PI * 2);
    pen.fill();
  } else if (kind === "flutter") {
    pen.globalAlpha = 0.95;
    const size = 4 + depth * 5;
    const sway = Math.sin(time * 1.4 + turn * 9);
    const flip = Math.abs(Math.cos(time * 2 + turn * 9));
    pen.ellipse(x + sway * 22, y, size, size * (0.2 + flip * 0.4), sway + turn * 6, 0, Math.PI * 2);
    pen.fill();
  } else if (kind === "dust") {
    pen.globalAlpha = 0.15 + depth * 0.4;
    pen.lineWidth = 1 + depth * 2;
    pen.moveTo(x, y);
    pen.lineTo(x + 14 + depth * 46, y - 2);
    pen.stroke();
  } else if (kind === "heat") {
    pen.globalAlpha = 0.45;
    pen.lineWidth = 3;
    for (let step = 0; step <= 30; step += 3) {
      pen.lineTo(x + Math.sin(step / 5 + time * 3 + turn * 9) * 5, y - step * 1.4);
    }
    pen.stroke();
  } else {
    pen.globalAlpha = 0.75;
    pen.lineWidth = 2;
    const wing = 6 + depth * 5;
    const lift = Math.sin(time * 7 + turn * 9) * wing * 0.6;
    pen.moveTo(x - wing, y - lift);
    pen.quadraticCurveTo(x - wing / 3, y - wing / 2, x, y);
    pen.quadraticCurveTo(x + wing / 3, y - wing / 2, x + wing, y - lift);
    pen.stroke();
  }
}

/** Whatever is falling or flying right now. Fills its positioned parent. */
export function Particles() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sky = useSky();
  const weather = sky?.weather;
  const phase = sky?.phase;
  const isStill = sky?.isStill;

  useEffect(() => {
    if (!weather || !phase) return;
    const recipe = getRecipe(weather, phase);
    const canvas = canvasRef.current!;
    const pen = canvas.getContext("2d");
    if (!pen) return;

    let width = 0;
    let height = 0;
    let frame = 0;
    let last = 0;
    let isVisible = false;
    let particles: Particle[] = [];

    function draw(now: number) {
      if (!pen || !recipe) return;
      // A tab coming back from the background must not jump ahead
      const delta = last ? Math.min(0.05, (now - last) / 1000) : 0;
      last = now;
      pen.clearRect(0, 0, width, height);
      pen.lineCap = "round";
      const margin = 60;
      for (const p of particles) {
        const speed = (0.4 + p.depth * 0.6) * delta;
        // Ripples stay where they landed
        if (recipe.kind !== "rain" || p.turn >= 0.25) {
          p.x += recipe.velocity[0] * speed;
          p.y += recipe.velocity[1] * speed;
        }
        if (p.y > height + margin) p.y = -margin;
        if (p.y < -margin) p.y = height + margin;
        if (p.x < -margin) p.x = width + margin;
        if (p.x > width + margin) p.x = -margin;
        drawParticle(pen, recipe, p, now / 1000);
      }
      if (!isStill && isVisible) frame = requestAnimationFrame(draw);
    }

    function start() {
      cancelAnimationFrame(frame);
      last = 0;
      frame = requestAnimationFrame(draw);
    }

    const resizer = new ResizeObserver(() => {
      const scale = Math.min(2, window.devicePixelRatio || 1);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = width * scale;
      canvas.height = height * scale;
      pen.scale(scale, scale);
      const count = recipe ? Math.ceil((width * height * recipe.density) / 10_000) : 0;
      particles = Array.from({ length: Math.min(MAX_PARTICLES, count) }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        depth: Math.random(),
        turn: Math.random(),
        color: recipe!.colors[Math.floor(Math.random() * recipe!.colors.length)],
      }));
      start();
    });
    const watcher = new IntersectionObserver(([entry]) => {
      isVisible = entry.isIntersecting;
      if (isVisible) start();
    });
    resizer.observe(canvas);
    watcher.observe(canvas);

    return () => {
      cancelAnimationFrame(frame);
      resizer.disconnect();
      watcher.disconnect();
    };
  }, [weather, phase, isStill]);

  return <canvas ref={canvasRef} aria-hidden="true" className="pointer-events-none absolute inset-0 size-full" />;
}
