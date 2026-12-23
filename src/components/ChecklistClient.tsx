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

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-zinc-800 bg-zinc-950 p-4">
        <div>
          <p className="font-terminal text-sm text-zinc-200">
            Progress:{" "}
            <span className="text-[#A3E635]">
              {completedCount} / {items.length}
            </span>
          </p>
          <p className="text-xs text-zinc-500">Saved locally in your browser.</p>
        </div>
        <button
          type="button"
          onClick={resetAll}
          className="rounded-md border border-zinc-700 px-3 py-1.5 font-terminal text-xs text-zinc-300 transition-colors hover:border-[#A3E635] hover:text-[#A3E635]"
        >
          Reset
        </button>
      </div>

      <ul className="space-y-3">
        {items.map((item) => {
          const isChecked = Boolean(checkedIds[item.id]);
          return (
            <li
              key={item.id}
              className="rounded-xl border border-zinc-800 bg-zinc-950 p-4 transition-colors hover:border-zinc-700"
            >
              <label className="flex cursor-pointer items-start gap-3">
                <input
                  type="checkbox"
                  checked={isChecked}
                  onChange={() => toggleItem(item.id)}
                  className="mt-1 h-4 w-4 accent-[#A3E635]"
                />
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`text-sm font-medium ${
                        isChecked
                          ? "text-zinc-500 line-through"
                          : "text-zinc-100"
                      }`}
                    >
                      {item.label}
                    </span>
                    <span className="rounded bg-zinc-900 px-2 py-0.5 font-terminal text-[11px] text-[#A3E635]">
                      {item.category}
                    </span>
                  </div>
                  <p className="text-xs text-zinc-500">{item.hint}</p>
                </div>
              </label>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
