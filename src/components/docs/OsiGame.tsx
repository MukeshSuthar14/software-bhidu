"use client";

import { useState } from "react";
import { cheer } from "@/lib/cheer";

const FLOORS = [
  { level: 7, name: "Application", example: "Chrome, HTTP" },
  { level: 6, name: "Presentation", example: "UTF-8, JPEG, encryption" },
  { level: 5, name: "Session", example: "Video call ka session" },
  { level: 4, name: "Transport", example: "TCP, UDP" },
  { level: 3, name: "Network", example: "IP address, ping" },
  { level: 2, name: "Data Link", example: "MAC address, switch" },
  { level: 1, name: "Physical", example: "Fiber, LAN cable, Wi-Fi signal" },
];

const CHOICES = ["Network", "Physical", "Session", "Application", "Data Link", "Transport", "Presentation"];

export function OsiGame() {
  const [filled, setFilled] = useState(0);
  const [wrong, setWrong] = useState<string | null>(null);

  const isDone = filled === FLOORS.length;
  const current = FLOORS[filled];

  function choose(name: string) {
    if (isDone || FLOORS.slice(0, filled).some((floor) => floor.name === name)) return;
    // Bhidu speaks up for mistakes and the win, not for every floor
    if (name !== current.name || filled + 1 === FLOORS.length) cheer(name === current.name);
    if (name === current.name) {
      setFilled(filled + 1);
      setWrong(null);
    } else {
      setWrong(name);
    }
  }

  let message = `Floor ${current?.level} pe kaun baithta hai?`;
  if (isDone) message = "Packet zameen pe pahunch gaya. Saari 7 manzil sahi.";
  else if (wrong) message = `${wrong} nahi. Hint dekh: ${current.example}.`;

  return (
    <div className="grid gap-6 md:grid-cols-[1.3fr_1fr]">
      <ol>
        {FLOORS.map(({ level, name, example }, index) => {
          const isFilled = index < filled;
          return (
            <li
              key={level}
              className={`flex min-h-12 items-center gap-4 border-2 border-b-0 px-3 last:border-b-2 ${
                index === filled ? "bg-brand text-board" : ""
              } border-rule`}
            >
              <span aria-hidden="true" className={`led text-2xl ${index === filled ? "text-board" : ""}`}>
                {level}
              </span>
              <span className="leading-tight">
                {isFilled && <strong className="text-led">{name}: </strong>}
                {example}
              </span>
            </li>
          );
        })}
      </ol>
      <div>
        <p role="status" className={`min-h-14 text-xl font-semibold ${wrong ? "text-alert" : ""}`}>
          {message}
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          {isDone ? (
            <button type="button" onClick={() => setFilled(0)} className="btn btn-brand">
              Play again
            </button>
          ) : (
            CHOICES.map((name) => {
              const isUsed = FLOORS.slice(0, filled).some((floor) => floor.name === name);
              return (
                <button
                  key={name}
                  type="button"
                  aria-disabled={isUsed}
                  onClick={() => choose(name)}
                  className={`btn ${isUsed ? "border-rule text-mist line-through" : ""}`}
                >
                  {name}
                </button>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
