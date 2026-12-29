"use client";

import { useState } from "react";

const HEIGHT = 200;
const spread = (count: number) =>
  Array.from({ length: count }, (_, index) => ((index + 0.5) / count) * HEIGHT);

export function McpWires() {
  const [apps, setApps] = useState(3);
  const [tools, setTools] = useState(4);
  const [hasMcp, setHasMcp] = useState(false);

  const appYs = spread(apps);
  const toolYs = spread(tools);
  const connectors = hasMcp ? apps + tools : apps * tools;

  return (
    <>
      <div className="flex flex-wrap gap-3">
        {["Bina MCP", "MCP ke saath"].map((label, index) => (
          <button
            key={label}
            type="button"
            aria-pressed={hasMcp === Boolean(index)}
            onClick={() => setHasMcp(Boolean(index))}
            className={`btn ${hasMcp === Boolean(index) ? "btn-brand" : ""}`}
          >
            {label}
          </button>
        ))}
      </div>

      <svg aria-hidden="true" viewBox={`0 0 400 ${HEIGHT}`} className="mx-auto my-5 w-full max-w-xl">
        <g strokeWidth="2.5" className={hasMcp ? "stroke-led" : "stroke-alert"}>
          {hasMcp ? (
            <>
              {appYs.map((y) => <line key={y} x1="30" y1={y} x2="200" y2={HEIGHT / 2} />)}
              {toolYs.map((y) => <line key={y} x1="200" y1={HEIGHT / 2} x2="370" y2={y} />)}
            </>
          ) : (
            appYs.flatMap((from) =>
              toolYs.map((to) => <line key={`${from}-${to}`} x1="30" y1={from} x2="370" y2={to} />)
            )
          )}
        </g>
        {appYs.map((y) => <circle key={y} cx="30" cy={y} r="13" className="fill-brand" />)}
        {toolYs.map((y) => (
          <rect key={y} x="358" y={y - 12} width="24" height="24" rx="4" className="fill-chalk" />
        ))}
        {hasMcp && (
          <>
            <rect x="160" y={HEIGHT / 2 - 24} width="80" height="48" rx="8" className="fill-led" />
            <text x="200" y={HEIGHT / 2 + 8} textAnchor="middle" fontSize="24" fontWeight="800" className="fill-board">
              MCP
            </text>
          </>
        )}
      </svg>

      <div className="grid gap-4 sm:grid-cols-2">
        <label>
          <span className="flex items-center gap-2">
            <span aria-hidden="true" className="size-4 rounded-full bg-brand" />
            AI apps: {apps}
          </span>
          <input
            type="range" min="1" max="6" value={apps}
            onChange={(event) => setApps(Number(event.target.value))}
            className="h-11 w-full accent-brand"
          />
        </label>
        <label>
          <span className="flex items-center gap-2">
            <span aria-hidden="true" className="size-4 rounded-md bg-chalk" />
            Tools: {tools}
          </span>
          <input
            type="range" min="1" max="6" value={tools}
            onChange={(event) => setTools(Number(event.target.value))}
            className="h-11 w-full accent-brand"
          />
        </label>
      </div>
      <p role="status" className="mt-3 flex flex-wrap items-baseline gap-x-4">
        <span className={`led text-3xl ${hasMcp ? "" : "text-alert"}`}>{connectors} connectors</span>
        <span className="text-mist tabular-nums">
          {apps} {hasMcp ? "+" : "×"} {tools}
        </span>
      </p>
    </>
  );
}
