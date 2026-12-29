"use client";

import { useRef, useState } from "react";
import { cheer } from "@/lib/cheer";

interface SorterItem {
  label: string;
  /** Index into `bins` */
  answer: number;
  why: string;
}

interface SorterGameProps {
  bins: string[];
  items: SorterItem[];
}

export function SorterGame({ bins, items }: SorterGameProps) {
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const questionRef = useRef<HTMLParagraphElement>(null);

  const item = items[index];
  const isDone = index === items.length;

  function pick(bin: number) {
    if (picked !== null) return;
    setPicked(bin);
    cheer(bin === item.answer);
    if (bin === item.answer) setScore(score + 1);
  }

  function goTo(next: number) {
    setIndex(next);
    setPicked(null);
    if (next === 0) setScore(0);
    questionRef.current?.focus();
  }

  return (
    <div className="flex min-h-72 flex-col">
      <p className="text-mist tabular-nums">
        {isDone ? "Khatam" : `${index + 1} / ${items.length}`} · Score {score}
      </p>
      <p
        ref={questionRef}
        tabIndex={-1}
        className="led mt-3 text-2xl leading-tight outline-none sm:text-4xl"
      >
        {isDone ? `${score} / ${items.length} sahi` : item.label}
      </p>

      {isDone ? (
        <div className="mt-6">
          <p className="mb-5">
            {score === items.length
              ? "Ek bhi galti nahi. Interview mein yahi bolna, bhidu."
              : "Galat wale ka reason yaad rakh, phir ek round aur."}
          </p>
          <button type="button" onClick={() => goTo(0)} className="btn btn-brand">
            Play again
          </button>
        </div>
      ) : (
        <>
          <div className="mt-6 flex flex-wrap gap-3">
            {bins.map((bin, binIndex) => {
              const isAnswer = picked !== null && binIndex === item.answer;
              const isWrongPick = picked === binIndex && !isAnswer;
              return (
                <button
                  key={bin}
                  type="button"
                  aria-disabled={picked !== null}
                  onClick={() => pick(binIndex)}
                  className={`btn ${isAnswer ? "border-led bg-led text-board" : ""} ${
                    isWrongPick ? "border-alert text-alert line-through" : ""
                  }`}
                >
                  {bin}
                </button>
              );
            })}
          </div>
          <div role="status" className="mt-5">
            {picked !== null && (
              <p>
                <strong className={picked === item.answer ? "text-led" : "text-alert"}>
                  {picked === item.answer ? "Sahi." : `Nahi, ${bins[item.answer]}.`}
                </strong>{" "}
                {item.why}
              </p>
            )}
          </div>
          {picked !== null && (
            <button
              type="button"
              onClick={() => goTo(index + 1)}
              className="btn btn-brand mt-5 self-start"
            >
              {index + 1 === items.length ? "See score" : "Next"}
            </button>
          )}
        </>
      )}
    </div>
  );
}
