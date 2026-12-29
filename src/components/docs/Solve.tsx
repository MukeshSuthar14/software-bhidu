"use client";

import { useState } from "react";
import { cheer } from "@/lib/cheer";

interface SolveOption {
  label: string;
  /** Why this one fails. Leave it out on the right answer. */
  oops?: string;
}

interface SolveProps {
  question: string;
  options: SolveOption[];
  /** Shown once the right option is picked */
  win: string;
  problem: React.ReactNode;
  solved: React.ReactNode;
}

/** An animated problem with options. The right one swaps in the fixed scene. */
export function Solve({ question, options, win, problem, solved }: SolveProps) {
  const [tried, setTried] = useState<string[]>([]);

  const last = options.find(({ label }) => label === tried[tried.length - 1]);
  const isSolved = last !== undefined && !last.oops;

  function choose({ label, oops }: SolveOption) {
    if (tried.includes(label)) return;
    setTried([...tried, label]);
    cheer(!oops);
  }

  return (
    <div>
      <svg
        key={String(isSolved)}
        aria-hidden="true"
        viewBox="0 0 400 200"
        className={`scene mx-auto w-full max-w-2xl rounded-2xl border-2 ${isSolved ? "border-led" : "border-rule"}`}
      >
        {isSolved ? solved : problem}
      </svg>
      <p className="mt-5 text-xl leading-snug font-semibold sm:text-2xl">{question}</p>
      <div role="status" className="mt-2 min-h-14 sm:min-h-7">
        {last && <p className={isSolved ? "text-led" : "text-alert"}>{isSolved ? win : last.oops}</p>}
      </div>
      <div className="mt-4 flex flex-wrap gap-3">
        {isSolved ? (
          <button type="button" onClick={() => setTried([])} className="btn">
            Phir se tod
          </button>
        ) : (
          options.map((option) => {
            const isWrong = tried.includes(option.label);
            return (
              <button
                key={option.label}
                type="button"
                aria-disabled={isWrong}
                onClick={() => choose(option)}
                className={`btn text-left ${isWrong ? "border-rule text-mist line-through" : ""}`}
              >
                {option.label}
              </button>
            );
          })
        )}
      </div>
    </div>
  );
}
