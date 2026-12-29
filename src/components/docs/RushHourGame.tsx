"use client";

import { useState } from "react";
import { cheer } from "@/lib/cheer";

type Piece = "db" | "cache" | "lb" | "queue" | "scale" | "big";
type Slot = "lb" | "server" | "cache" | "db" | "queue";

interface Round {
  time: string;
  problem: string;
  hurting: Slot;
  answer: Piece;
  why: string;
}

const PIECES: { id: Piece; label: string; hint: string }[] = [
  { id: "big", label: "Bada server", hint: "Bada server bhi girega, aur uski ek limit hai." },
  { id: "cache", label: "Redis cache", hint: "Cache baar baar padhe jaane wale data ke liye hai." },
  { id: "queue", label: "Message queue", hint: "Queue slow kaam ko background mein bhejti hai." },
  { id: "db", label: "Database", hint: "Database data bachata hai. Yahan dikkat kuch aur hai." },
  { id: "scale", label: "Aur servers", hint: "Server jodega, par abhi asli dikkat woh nahi hai." },
  { id: "lb", label: "Load balancer", hint: "Load balancer traffic baantta hai. Yahan dikkat kuch aur hai." },
];

const ROUNDS: Round[] = [
  {
    time: "10:00 AM",
    problem: "Server restart hua aur saari rides gayab. Data sirf memory mein tha.",
    hurting: "server",
    answer: "db",
    why: "Ride aur payment ab database mein hain. Server restart ho, data bachega.",
  },
  {
    time: "6:00 PM",
    problem: "10 lakh riders ek hi surge price pooch rahe hain. Database haanf raha hai.",
    hurting: "db",
    answer: "cache",
    why: "Surge price ab Redis se aata hai. Database ko saans mili.",
  },
  {
    time: "6:30 PM",
    problem: "Ek hi server tha, woh gir gaya. Poori app band.",
    hurting: "server",
    answer: "lb",
    why: "Ab do server hain. Ek gire, toh load balancer doosre pe bhejta hai.",
  },
  {
    time: "7:15 PM",
    problem: "Ride khatam, par rider 5 second se receipt email ka wait kar raha hai.",
    hurting: "server",
    answer: "queue",
    why: "Email queue mein gaya, worker bhej dega. Rider ko turant jawab.",
  },
  {
    time: "New Year night",
    problem: "Dono servers ka CPU 100%. Traffic badhta hi ja raha hai.",
    hurting: "server",
    answer: "scale",
    why: "Horizontal scaling: jitna traffic, utne server. Chalo chal rahi hai.",
  },
];

function Node({ label, isOn, isHurting }: { label: string; isOn: boolean; isHurting: boolean }) {
  let look = "border-dashed border-rule text-mist";
  if (isHurting) look = "border-alert bg-alert text-board";
  else if (isOn) look = "border-led text-led";
  return (
    <span
      className={`flex min-h-12 flex-1 items-center justify-center rounded-2xl border-2 px-2 text-center text-base leading-tight font-semibold ${look}`}
    >
      {label}
    </span>
  );
}

function Arrow() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="size-6 shrink-0 self-center text-mist max-sm:rotate-90">
      <path d="M3 12h17m-6-6 6 6-6 6" />
    </svg>
  );
}

export function RushHourGame() {
  const [roundIndex, setRoundIndex] = useState(0);
  const [wrong, setWrong] = useState<Piece | null>(null);
  const [mistakes, setMistakes] = useState(0);

  const round: Round | undefined = ROUNDS[roundIndex];
  const placed = ROUNDS.slice(0, roundIndex).map(({ answer }) => answer);
  const has = (piece: Piece) => placed.includes(piece);
  const hurts = (slot: Slot) => round?.hurting === slot;

  let serverLabel = "1 server";
  if (has("lb")) serverLabel = "2 servers";
  if (has("scale")) serverLabel = "Servers × 8";

  function choose(piece: Piece) {
    if (!round || has(piece)) return;
    cheer(piece === round.answer);
    if (piece === round.answer) {
      setRoundIndex(roundIndex + 1);
      setWrong(null);
    } else {
      setWrong(piece);
      setMistakes(mistakes + 1);
    }
  }

  function restart() {
    setRoundIndex(0);
    setWrong(null);
    setMistakes(0);
  }

  return (
    <>
      <div role="status" className="min-h-44 sm:min-h-36">
        {roundIndex > 0 && !wrong && (
          <p className="mb-3 text-led">{ROUNDS[roundIndex - 1].why}</p>
        )}
        {wrong && (
          <p className="mb-3 text-alert">{PIECES.find(({ id }) => id === wrong)?.hint}</p>
        )}
        {round ? (
          <>
            <p className="led text-2xl sm:text-3xl">{round.time}</p>
            <p className="mt-1 text-xl leading-snug font-semibold sm:text-2xl">{round.problem}</p>
          </>
        ) : (
          <>
            <p className="led text-3xl sm:text-4xl">Chalo bach gayi</p>
            <p className="mt-1 text-xl">
              {mistakes === 0
                ? "Ek bhi galat piece nahi. Senior material."
                : `Galat pieces: ${mistakes}. Zero mein karke dikha.`}
            </p>
          </>
        )}
      </div>

      <div aria-hidden="true" className="my-5 flex flex-col gap-2 sm:flex-row">
        <Node label="Riders" isOn isHurting={false} />
        <Arrow />
        <Node label="Load balancer" isOn={has("lb")} isHurting={hurts("lb")} />
        <Arrow />
        <Node label={serverLabel} isOn isHurting={hurts("server")} />
        <Arrow />
        <span className="flex gap-2 sm:flex-[1.3] sm:flex-col">
          <Node label="Redis" isOn={has("cache")} isHurting={hurts("cache")} />
          <Node label="Database" isOn={has("db")} isHurting={hurts("db")} />
          <Node label="Queue + worker" isOn={has("queue")} isHurting={hurts("queue")} />
        </span>
      </div>

      {round ? (
        <div className="flex flex-wrap gap-3">
          {PIECES.map(({ id, label }) => (
            <button
              key={id}
              type="button"
              aria-disabled={has(id)}
              onClick={() => choose(id)}
              className={`btn ${has(id) ? "border-rule text-mist line-through" : ""}`}
            >
              {label}
            </button>
          ))}
        </div>
      ) : (
        <button type="button" onClick={restart} className="btn btn-brand">
          Play again
        </button>
      )}
    </>
  );
}
