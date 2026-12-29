"use client";

import { useSyncExternalStore } from "react";
import type { ChecklistItem } from "@/types/video";

const STORAGE_KEY = "bhidu_slow_api_checklist_v1";
const EMPTY_SNAPSHOT = "{}";

function subscribe(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener("bhidu-checklist-update", callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener("bhidu-checklist-update", callback);
  };
}

function getSnapshot(): string {
  try {
    return localStorage.getItem(STORAGE_KEY) ?? EMPTY_SNAPSHOT;
  } catch {
    return EMPTY_SNAPSHOT;
  }
}

function getServerSnapshot(): string {
  return EMPTY_SNAPSHOT;
}

interface ChecklistClientProps {
  items: ChecklistItem[];
}

export function ChecklistClient({ items }: ChecklistClientProps) {
  const raw = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  let checkedIds: Record<string, boolean> = {};
  try {
    checkedIds = JSON.parse(raw) as Record<string, boolean>;
  } catch {
    checkedIds = {};
  }

  function toggleItem(id: string) {
    const next = { ...checkedIds, [id]: !checkedIds[id] };
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      window.dispatchEvent(new Event("bhidu-checklist-update"));
    } catch {
      // Ignore storage quota errors
    }
  }

  function resetAll() {
    try {
      localStorage.removeItem(STORAGE_KEY);
      window.dispatchEvent(new Event("bhidu-checklist-update"));
    } catch {
      // Ignore
    }
  }

  const completedCount = items.filter((item) => checkedIds[item.id]).length;

  const isComplete = completedCount === items.length;

  return (
    <div>
      <div className="rounded-3xl border border-rule bg-page p-5 sm:p-6">
        <div className="flex items-center justify-between gap-4">
          <p role="status" className="text-lg">
            <span className="mr-2 text-3xl font-extrabold text-accent tabular-nums">
              {completedCount}/{items.length}
            </span>
            {isComplete ? "All checked. Now measure it again." : "checked"}
          </p>
          <button
            type="button"
            onClick={resetAll}
            disabled={completedCount === 0}
            className="btn disabled:pointer-events-none disabled:opacity-40"
          >
            Reset
          </button>
        </div>
        <div aria-hidden="true" className="mt-4 flex gap-1.5">
          {items.map((item, index) => (
            <span
              key={item.id}
              className={`h-3 flex-1 rounded-full transition-colors duration-300 ${index < completedCount ? "bg-accent" : "bg-rule"}`}
            />
          ))}
        </div>
      </div>
      <p className="mt-3 text-mist">Your progress is saved in this browser.</p>

      <ul className="mt-8 border-t border-rule">
        {items.map((item) => {
          const isChecked = Boolean(checkedIds[item.id]);
          return (
            <li key={item.id} className="border-b border-rule">
              <label className="flex cursor-pointer items-start gap-4 py-5 sm:gap-5 sm:px-3">
                <input
                  type="checkbox"
                  checked={isChecked}
                  onChange={() => toggleItem(item.id)}
                  className="checkbox mt-0.5 size-6 shrink-0"
                />
                <span className="flex-1">
                  <span
                    className={`block text-xl leading-snug font-semibold ${
                      isChecked ? "text-mist line-through" : ""
                    }`}
                  >
                    {item.label}
                  </span>
                  <span className="mt-1 block text-lg text-mist">{item.hint}</span>
                </span>
                <span className="hidden text-mist sm:block">{item.category}</span>
              </label>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
