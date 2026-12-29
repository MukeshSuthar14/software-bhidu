"use client";

import { useState } from "react";

const PROBLEMS = [
  { id: "columns", bug: "SELECT * se 5 MB response", fix: "Sirf kaam ke columns", slow: 400, fast: 10 },
  { id: "sequential", bug: "3 calls, ek ke baad ek", fix: "Teeno parallel", slow: 900, fast: 300 },
  { id: "email", bug: "Request ke andar email aur PDF", fix: "Queue mein daala", slow: 5000, fast: 50 },
  { id: "n-plus-one", bug: "N+1: loop mein 101 queries", fix: "JOIN se 2 queries", slow: 800, fast: 20 },
];

const TARGET_MS = 1000;
const FEWEST_FIXES = 3;
const LONGEST_MS = Math.max(...PROBLEMS.map((problem) => problem.slow));

export function ApiFixGame() {
  const [fixed, setFixed] = useState<string[]>([]);

  const total = PROBLEMS.reduce(
    (sum, { id, slow, fast }) => sum + (fixed.includes(id) ? fast : slow),
    0
  );
  const isWon = total < TARGET_MS;

  let message = "Kaunsa pehle theek karega? Bar pe click kar.";
  if (isWon && fixed.length === FEWEST_FIXES) {
    message = "Perfect. Sabse lambe bar pehle, 3 fix mein kaam khatam.";
  } else if (isWon) {
    message = "Ho gaya, par 3 fix kaafi the. Sabse lamba bar pehle pakad.";
  } else if (fixed.length > 0) {
    message = "Abhi bhi 1 second se upar. Agla lamba bar dhoondh.";
  }

  function toggle(id: string) {
    setFixed(fixed.includes(id) ? fixed.filter((other) => other !== id) : [...fixed, id]);
  }

  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-mist">GET /rides ka response time</p>
          <p className={`led text-5xl tabular-nums sm:text-6xl ${isWon ? "" : "text-alert"}`}>
            {total.toLocaleString("en-IN")} ms
          </p>
        </div>
        <button
          type="button"
          onClick={() => setFixed([])}
          disabled={fixed.length === 0}
          className="btn disabled:pointer-events-none disabled:opacity-40"
        >
          Reset
        </button>
      </div>
      <p role="status" className="mt-3 min-h-14 sm:min-h-7">
        {message}
      </p>

      <ul className="mt-4 space-y-2">
        {PROBLEMS.map(({ id, bug, fix, slow, fast }) => {
          const isFixed = fixed.includes(id);
          const time = isFixed ? fast : slow;
          return (
            <li key={id}>
              <button
                type="button"
                aria-pressed={isFixed}
                onClick={() => toggle(id)}
                className="w-full cursor-pointer rounded-2xl border-2 border-rule p-3 text-left hover:border-chalk"
              >
                <span className="flex justify-between gap-4">
                  <span className="font-semibold">{isFixed ? fix : bug}</span>
                  <span className="whitespace-nowrap tabular-nums">{time} ms</span>
                </span>
                <span
                  aria-hidden="true"
                  className={`mt-2 block h-4 min-w-1 duration-500 motion-safe:transition-[width] ${
                    isFixed ? "bg-led" : "bg-alert"
                  }`}
                  style={{ width: `${(time / LONGEST_MS) * 100}%` }}
                />
              </button>
            </li>
          );
        })}
      </ul>
    </>
  );
}
