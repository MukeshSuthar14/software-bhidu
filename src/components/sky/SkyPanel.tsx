"use client";

import { useSyncExternalStore } from "react";
import { SkyIcon } from "@/components/sky/SkyIcon";
import { useSky } from "@/components/sky/useSky";
import { readChoice, SKY_EVENT, SKY_STORAGE_KEY, type Phase, type SkyChoice, type Weather } from "@/lib/sky";

const PHASES: { id: Phase; label: string }[] = [
  { id: "dawn", label: "Subah" },
  { id: "day", label: "Din" },
  { id: "dusk", label: "Shaam" },
  { id: "night", label: "Raat" },
];

const WEATHERS: { id: Weather; label: string }[] = [
  { id: "clear", label: "Saaf" },
  { id: "cloudy", label: "Badal" },
  { id: "rain", label: "Baarish" },
  { id: "storm", label: "Toofan" },
  { id: "fog", label: "Kohra" },
  { id: "snow", label: "Baraf" },
  { id: "heat", label: "Garmi" },
  { id: "dust", label: "Aandhi" },
  { id: "leaves", label: "Patjhad" },
  { id: "petals", label: "Basant" },
];

function subscribe(callback: () => void) {
  window.addEventListener(SKY_EVENT, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(SKY_EVENT, callback);
    window.removeEventListener("storage", callback);
  };
}

function save(choice: SkyChoice) {
  try {
    localStorage.setItem(SKY_STORAGE_KEY, JSON.stringify(choice));
  } catch {
    return; // Storage is blocked, so the sky stays on the clock.
  }
  window.dispatchEvent(new Event(SKY_EVENT));
}

function Option({ isOn, onPick, children }: { isOn: boolean; onPick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      aria-pressed={isOn}
      onClick={onPick}
      className={`flex min-h-11 cursor-pointer items-center gap-2 rounded-xl px-3 font-semibold ${
        isOn ? "bg-brand text-board" : "bg-rule/45 hover:bg-rule"
      }`}
    >
      {children}
    </button>
  );
}

/** Nav button that shows the current sky and lets the visitor pick another one. */
export function SkyPanel() {
  const sky = useSky();
  const saved = useSyncExternalStore(subscribe, () => JSON.stringify(readChoice()), () => "{}");
  const choice: SkyChoice = JSON.parse(saved);

  const phaseLabel = PHASES.find(({ id }) => id === sky?.phase)?.label;
  const weatherLabel = WEATHERS.find(({ id }) => id === sky?.weather)?.label;

  return (
    <>
      <button
        type="button"
        popoverTarget="sky-panel"
        title="Mausam badal"
        aria-label={sky ? `Mausam: ${phaseLabel}, ${weatherLabel}. Change it` : "Change the weather"}
        className="grid size-11 cursor-pointer place-items-center rounded-full hover:bg-rule"
      >
        {sky && <SkyIcon weather={sky.weather} phase={sky.phase} />}
      </button>
      <div
        id="sky-panel"
        popover="auto"
        lang="hi-Latn"
        className="sky-panel w-[min(24rem,calc(100vw-2rem))] overflow-y-auto rounded-3xl bg-panel p-5 text-chalk shadow-ride"
      >
        <p className="text-2xl font-extrabold">Mausam badal</p>
        <p className="mb-4 text-mist">Auto pe tere time aur season ke hisaab se chalega.</p>

        <h2 className="mb-2 font-semibold">Time</h2>
        <div className="mb-5 flex flex-wrap gap-2">
          <Option isOn={!choice.phase} onPick={() => save({ ...choice, phase: undefined })}>Auto</Option>
          {PHASES.map(({ id, label }) => (
            <Option key={id} isOn={choice.phase === id} onPick={() => save({ ...choice, phase: id })}>
              {label}
            </Option>
          ))}
        </div>

        <h2 className="mb-2 font-semibold">Mausam</h2>
        <div className="mb-5 flex flex-wrap gap-2">
          <Option isOn={!choice.weather} onPick={() => save({ ...choice, weather: undefined })}>Auto</Option>
          {WEATHERS.map(({ id, label }) => (
            <Option key={id} isOn={choice.weather === id} onPick={() => save({ ...choice, weather: id })}>
              <SkyIcon weather={id} />
              {label}
            </Option>
          ))}
        </div>

        <label className="flex min-h-11 cursor-pointer items-center gap-3 font-semibold">
          <input
            type="checkbox"
            checked={Boolean(choice.still)}
            onChange={(event) => save({ ...choice, still: event.target.checked || undefined })}
            className="checkbox size-6"
          />
          Animation rok de
        </label>
      </div>
    </>
  );
}
