"use client";

import { useState } from "react";

// The model is minutes = w × km. One order: 8 km took 32 minutes, so the best w is 4.
const KM = 8;
const MINUTES = 32;
const START_W = 1;
const MAX_DISTANCE = 4.5;

const RATES = [
  { label: "Chinti", value: 0.0005 },
  { label: "Sahi step", value: 0.003 },
  { label: "Kangaroo", value: 0.0165 },
];

const lossAt = (w: number) => (w * KM - MINUTES) ** 2;
const MAX_LOSS = lossAt(4 + MAX_DISTANCE);

const toX = (w: number) => 20 + ((w - 4 + MAX_DISTANCE) / (2 * MAX_DISTANCE)) * 360;
const toY = (w: number) => 180 - (lossAt(w) / MAX_LOSS) * 160;

const CURVE = Array.from({ length: 41 }, (_, index) => {
  const w = 4 - MAX_DISTANCE + (index / 40) * 2 * MAX_DISTANCE;
  return `${toX(w).toFixed(1)},${toY(w).toFixed(1)}`;
}).join(" ");

export function GradientGame() {
  const [rate, setRate] = useState(RATES[0]);
  const [path, setPath] = useState([START_W]);

  const w = path[path.length - 1];
  const nextW = w - rate.value * 2 * KM * (w * KM - MINUTES);
  const hasArrived = lossAt(w) < 1;
  const isFlyingOff = Math.abs(nextW - 4) > MAX_DISTANCE;

  let message = "Step daba. Ball ko ghaati ke sabse neeche le ja.";
  if (hasArrived) message = `${path.length - 1} steps mein pahunch gaya. 8 km = 32 minute, machine ne khud seekha.`;
  else if (isFlyingOff) message = "Kangaroo ghaati ke bahar kood gaya. Learning rate kam kar.";
  else if (path.length > 6 && rate === RATES[0]) message = "Chinti pahunchegi zaroor, par kal subah tak.";

  return (
    <>
      <div className="flex flex-wrap gap-3">
        {RATES.map((option) => (
          <button
            key={option.label}
            type="button"
            aria-pressed={rate === option}
            onClick={() => {
              setRate(option);
              setPath([START_W]);
            }}
            className={`btn ${rate === option ? "btn-brand" : ""}`}
          >
            {option.label}
          </button>
        ))}
      </div>

      <svg aria-hidden="true" viewBox="0 0 400 200" className="mx-auto my-4 w-full max-w-xl">
        <polyline points={CURVE} fill="none" className="stroke-mist" strokeWidth="3" />
        <polyline
          points={path.map((point) => `${toX(point)},${toY(point)}`).join(" ")}
          fill="none"
          className="stroke-brand"
          strokeWidth="2"
          strokeDasharray="4 4"
        />
        {path.map((point, index) => (
          <circle key={index} cx={toX(point)} cy={toY(point)} r="4" className="fill-brand" />
        ))}
        <circle cx={toX(w)} cy={toY(w)} r="10" className={isFlyingOff ? "fill-alert" : "fill-led"} />
      </svg>

      <div className="flex flex-wrap items-center gap-x-8 gap-y-3">
        <p className="led text-2xl tabular-nums">w {w.toFixed(2)}</p>
        <p className="led text-2xl tabular-nums">loss {lossAt(w).toFixed(1)}</p>
      </div>
      <p role="status" className="mt-3 min-h-14">{message}</p>
      <div className="mt-3 flex flex-wrap gap-3">
        <button
          type="button"
          aria-disabled={hasArrived || isFlyingOff}
          onClick={() => {
            if (!hasArrived && !isFlyingOff) setPath([...path, nextW]);
          }}
          className={`btn ${hasArrived || isFlyingOff ? "opacity-40" : "btn-brand"}`}
        >
          Take a step
        </button>
        <button type="button" onClick={() => setPath([START_W])} className="btn">
          Reset
        </button>
      </div>
    </>
  );
}
