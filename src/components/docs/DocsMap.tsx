"use client";

import Link from "next/link";
import { useLayoutEffect, useRef, useState } from "react";
import { ChaloCar, CityMap } from "@/components/sky/CityMap";

interface MapTopic {
  slug: string;
  title: string;
  stops: { id: string; title: string; isGame: boolean; rule: string; videoUrl: string }[];
}

/** Where each topic sits on the city map, in percent. Routes follow the roads in CityMap. */
const PLACES: Record<string, { label: string; route: number[] }> = {
  "chalo-system-design": { label: "Chalo App", route: [18, 82, 18, 50, 42, 50, 42, 22, 66, 22] },
  "api-mistakes": { label: "API Mistakes", route: [18, 82, 18, 22] },
  "backend-tips": { label: "Backend Tips", route: [18, 82, 42, 82, 42, 50, 66, 50] },
  protocols: { label: "Protocols", route: [18, 82, 66, 82, 66, 66, 80, 66] },
  "ai-engineering": { label: "AI Engineering", route: [18, 82, 80, 82, 80, 36] },
  cloud: { label: "Cloud", route: [18, 82, 80, 82] },
};

const CAR_SPEED = 40; // Percent of the map per second

/** Points passed when driving `route` from one distance to another. Each is x, y and distance. */
function drive(route: number[], from: number, to: number) {
  const corners = [{ x: route[0], y: route[1], at: 0 }];
  for (let i = 2; i < route.length; i += 2) {
    const last = corners[corners.length - 1];
    const length = Math.abs(route[i] - last.x) + Math.abs(route[i + 1] - last.y);
    corners.push({ x: route[i], y: route[i + 1], at: last.at + length });
  }
  const total = corners[corners.length - 1].at;

  function pointAt(share: number) {
    const at = share * total;
    const next = Math.max(1, corners.findIndex((corner) => corner.at >= at));
    const [a, b] = [corners[next - 1], corners[next]];
    const part = (at - a.at) / (b.at - a.at);
    return { x: a.x + (b.x - a.x) * part, y: a.y + (b.y - a.y) * part, at };
  }

  const start = pointAt(from);
  const end = pointAt(to);
  const [low, high] = [Math.min(start.at, end.at), Math.max(start.at, end.at)];
  const passed = corners.filter(({ at }) => at > low && at < high);
  if (to < from) passed.reverse();
  return [start, ...passed, end];
}

export function DocsMap({ topics: allTopics }: { topics: MapTopic[] }) {
  // A new topic shows on the map once it has a place
  const topics = allTopics.filter(({ slug }) => slug in PLACES);
  const [topicIndex, setTopicIndex] = useState(0);
  const [stopIndex, setStopIndex] = useState(0);
  const carRef = useRef<HTMLSpanElement>(null);
  const parked = useRef({ slug: "", share: 0 });

  const topic = topics[topicIndex];
  const stop = topic.stops[stopIndex];
  const { label, route } = PLACES[topic.slug];
  const share = (stopIndex + 0.5) / topic.stops.length;
  const position = drive(route, share, share)[0];

  useLayoutEffect(() => {
    const car = carRef.current!;
    const from = parked.current.slug === topic.slug ? parked.current.share : 0;
    parked.current = { slug: topic.slug, share };
    if (from === share || document.documentElement.dataset.motion === "off") return;

    const points = drive(route, from, share);
    const start = points[0].at;
    const distance = points[points.length - 1].at - start;
    const ride = car.animate(
      points.map(({ x, y, at }) => ({
        left: `${x}%`,
        top: `${y}%`,
        offset: (at - start) / distance,
      })),
      { duration: (Math.abs(distance) / CAR_SPEED) * 1000, easing: "ease-in-out" }
    );
    return () => ride.cancel();
  }, [topic.slug, route, share]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <div className="ride-in grid overflow-hidden rounded-[28px] border-8 border-panel bg-panel shadow-ride lg:min-h-[44rem] lg:grid-cols-[22rem_minmax(0,1fr)]">
        <div className="relative h-[27rem] overflow-hidden rounded-[20px] sm:h-[34rem] lg:order-2 lg:h-auto">
          <CityMap route={route} hasTraffic={false} />
          <span className="map-pin rounded-full bg-board px-4 py-2 font-bold text-white" style={{ left: "18%", top: "91%" }}>
            Tu yahan
          </span>
          <ul>
            {topics.map(({ slug }, index) => {
              const place = PLACES[slug];
              const isOn = index === topicIndex;
              return (
                <li
                  key={slug}
                  // Phones are narrow, so nudge the outer pins in from the frame
                  className={`map-pin ${{ 18: "max-[480px]:ml-2.5", 80: "max-[480px]:-ml-3" }[place.route.at(-2)!] ?? ""}`}
                  style={{ left: `${place.route.at(-2)}%`, top: `${place.route.at(-1)}%` }}
                >
                  <button
                    type="button"
                    aria-pressed={isOn}
                    onClick={() => {
                      setTopicIndex(index);
                      setStopIndex(0);
                    }}
                    className={`min-h-11 cursor-pointer rounded-full border-3 border-board px-3 font-bold whitespace-nowrap text-board transition-transform max-[480px]:px-2 max-[480px]:text-sm hover:scale-105 sm:px-4 ${
                      isOn ? "bg-[#ff2e63]" : "bg-white"
                    }`}
                  >
                    {place.label}
                  </button>
                </li>
              );
            })}
          </ul>
          <span
            ref={carRef}
            className="map-pin pointer-events-none"
            style={{ left: `${position.x}%`, top: `${position.y}%` }}
          >
            <ChaloCar />
          </span>
        </div>

        <div lang="hi-Latn" className="flex flex-col px-2 pt-6 pb-2 sm:px-4 lg:pt-4 lg:pr-6 lg:pb-4">
          <h2 className="display text-4xl">{label}</h2>
          <p className="mt-2 mb-4 text-lg text-mist">Map pe doosri jagah chun, route badal jayega.</p>
          <ul className="mb-5">
            {topic.stops.map(({ id, title, isGame }, index) => {
              const isOn = index === stopIndex;
              return (
                <li key={id}>
                  <button
                    type="button"
                    aria-pressed={isOn}
                    onClick={() => setStopIndex(index)}
                    className={`flex min-h-15 w-full cursor-pointer items-center gap-3.5 rounded-xl px-3.5 py-2 text-left ${
                      isOn ? "bg-brand/18" : "hover:bg-rule/50"
                    }`}
                  >
                    <span aria-hidden="true" className={`size-3.5 shrink-0 rounded-full ${isOn ? "bg-brand" : "bg-chalk"}`} />
                    <span className="flex-1 text-lg leading-tight font-bold">{title}</span>
                    <span className="text-mist">{isGame ? "Game" : "Solve"}</span>
                  </button>
                </li>
              );
            })}
          </ul>
          <div className="on-board mt-auto rounded-3xl bg-board p-5 text-chalk [--brand:var(--pink)]">
            <p role="status" className="mb-4 min-h-14 text-xl leading-snug font-semibold">{stop.rule}</p>
            <Link href={`/docs/${topic.slug}#${stop.id}`} className="btn btn-brand w-full text-lg">
              {stop.isGame ? "Game khel" : "Solve kar"}
            </Link>
            <a href={stop.videoUrl} target="_blank" rel="noopener noreferrer" className="btn mt-3 w-full text-lg">
              Video dekh
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
