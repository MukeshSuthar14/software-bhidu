import type { Metadata } from "next";
import { ChecklistClient } from "@/components/ChecklistClient";
import { PageHeader } from "@/components/PageHeader";
import { Sheet } from "@/components/Sheet";
import { CHECKLIST_ITEMS } from "@/data/checklist";

export const metadata: Metadata = {
  title: "Slow API Checklist",
  description:
    "Interactive Slow API debugging checklist by Software Bhidu, saved in your browser.",
};

export default function ChecklistPage() {
  return (
    <>
      <PageHeader
        title="Slow API checklist"
        description="Run through these checks before blaming your server or upgrading your database."
      />
      <Sheet>
        <ChecklistClient items={CHECKLIST_ITEMS} />
      </Sheet>
    </>
  );
}
