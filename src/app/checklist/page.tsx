import type { Metadata } from "next";
import { ChecklistClient } from "@/components/ChecklistClient";
import { PageHeader } from "@/components/PageHeader";
import { CHECKLIST_ITEMS } from "@/data/checklist";

export const metadata: Metadata = {
  title: "Slow API Checklist",
  description:
    "Interactive Slow API debugging checklist by software.bhidu, saved in your browser.",
};

export default function ChecklistPage() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      <PageHeader
        title="Slow API checklist"
        description="Run through these checks before blaming your server or upgrading your database."
      />
      <ChecklistClient items={CHECKLIST_ITEMS} />
    </section>
  );
}
