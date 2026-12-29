"use client";

import { useState } from "react";

interface ToggleProps {
  labels: [string, string];
  before: React.ReactNode;
  after: React.ReactNode;
}

/** Flips between the broken and the fixed version of one picture. */
export function Toggle({ labels, before, after }: ToggleProps) {
  const [active, setActive] = useState(0);

  return (
    <>
      <div className="mb-5 flex flex-wrap gap-3">
        {labels.map((label, index) => (
          <button
            key={label}
            type="button"
            aria-pressed={active === index}
            onClick={() => setActive(index)}
            className={`btn ${active === index ? "btn-brand" : ""}`}
          >
            {label}
          </button>
        ))}
      </div>
      {/* Both share one grid cell, so switching never moves the page */}
      <div className="grid">
        {[before, after].map((panel, index) => (
          <div
            key={labels[index]}
            className={`col-start-1 row-start-1 min-w-0 ${active === index ? "" : "invisible"}`}
          >
            {panel}
          </div>
        ))}
      </div>
    </>
  );
}
