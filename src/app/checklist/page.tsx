import type { Metadata } from "next";
import { ChecklistClient } from "@/components/ChecklistClient";
import { CHECKLIST_ITEMS } from "@/data/checklist";

export const metadata: Metadata = {
  title: "Slow API Checklist",
  description:
    "Interactive Slow API debugging checklist by software.bhidu, saved in your browser.",
};

export default function ChecklistPage() {
  return (
    <section className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <div className="mb-8">
        <h1 className="font-terminal text-2xl font-bold text-[#A3E635] sm:text-3xl">
          &gt; Slow API Checklist
        </h1>
        <p className="mt-2 text-sm text-zinc-400">
          Run through these checks before blaming your server or upgrading your
          database.
        </p>
      </div>

      <ChecklistClient items={CHECKLIST_ITEMS} />
    </section>
  );
}
