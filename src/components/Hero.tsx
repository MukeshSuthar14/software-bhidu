import Link from "next/link";
import { DriverCard } from "@/components/sky/DriverCard";

const RIDES = [
  { href: "/shorts", label: "Shorts", note: "1 minute se kam" },
  { href: "/videos", label: "Videos", note: "Poora breakdown" },
  { href: "/docs", label: "Docs", note: "Khel ke seekh" },
  { href: "/#series", label: "Series", note: "Step by step" },
];

export function Hero() {
  return (
    <section className="flex min-h-[40rem] items-center py-14">
      <div className="mx-auto flex w-full max-w-6xl flex-wrap items-end justify-between gap-x-8 gap-y-24 px-4 sm:px-6">
        <div lang="hi-Latn" className="ride-in w-full max-w-[29.5rem] rounded-[28px] bg-panel p-6 shadow-ride sm:p-8">
          <h1 className="display text-[clamp(2.4rem,5vw,3.4rem)]">Kahan jaana hai, bhidu?</h1>
          <p className="mt-2 mb-4 text-lg leading-snug text-mist">
            Backend aur system design, bina boring theory.
          </p>
          <ul>
            {RIDES.map(({ href, label, note }) => (
              <li key={label} className="border-t border-rule">
                <Link href={href} className="group flex min-h-14 items-center justify-between gap-3">
                  <span className="text-xl font-bold underline-offset-4 group-hover:underline">{label}</span>
                  <span className="text-lg text-mist">{note}</span>
                </Link>
              </li>
            ))}
          </ul>
          <Link href="/docs" className="btn btn-brand mt-3 min-h-14 w-full text-xl">
            Chalo
          </Link>
        </div>
        <div className="w-full max-w-85 max-md:mx-auto">
          <DriverCard isHome />
        </div>
      </div>
    </section>
  );
}
