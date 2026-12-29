const TONES = {
  panel: "bg-panel",
  sky: "bg-band-sky",
};

interface SheetProps {
  id?: string;
  tone?: keyof typeof TONES;
  children: React.ReactNode;
}

/** Card that page content sits on, so text stays readable over the city map. */
export function Sheet({ id, tone = "panel", children }: SheetProps) {
  return (
    <section id={id} className="mx-auto w-full max-w-6xl px-4 pb-10 sm:px-6">
      <div className={`rounded-[28px] p-5 shadow-ride sm:p-8 ${TONES[tone]}`}>{children}</div>
    </section>
  );
}
