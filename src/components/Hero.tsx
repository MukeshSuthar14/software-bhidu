"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

const FULL_TEXT = "> Dekh Bhidu_";

export function Hero() {
  const [typed, setTyped] = useState(FULL_TEXT);
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) {
      return;
    }

    let index = 0;
    const interval = setInterval(() => {
      index += 1;
      setTyped(FULL_TEXT.slice(0, index));
      if (index >= FULL_TEXT.length) {
        clearInterval(interval);
      }
    }, 65);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative overflow-hidden border-b border-zinc-800/80 py-12 sm:py-16">
      <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 sm:px-6 md:grid-cols-[1.2fr_0.8fr]">
        <div className="space-y-5">
          <div className="inline-flex items-center gap-2 rounded-full border border-zinc-800 bg-zinc-900/80 px-3 py-1 text-xs text-zinc-300">
            <span className="h-2 w-2 rounded-full bg-[#A3E635]" />
            <span>@software.bhidu</span>
          </div>

          <h1
            className="font-terminal text-3xl font-bold tracking-tight text-[#A3E635] sm:text-5xl"
            aria-label="Dekh Bhidu"
          >
            {typed}
          </h1>

          <p className="max-w-xl text-base text-zinc-300 sm:text-lg">
            Backend made simple
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Link
              href="/shorts"
              className="inline-flex items-center justify-center rounded-md bg-[#A3E635] px-5 py-2.5 font-terminal text-sm font-bold text-[#0B0B0B] transition-opacity hover:opacity-90"
            >
              Watch Reels
            </Link>
            <Link
              href="/checklist"
              className="inline-flex items-center justify-center rounded-md border border-zinc-700 px-5 py-2.5 font-terminal text-sm font-medium text-zinc-200 transition-colors hover:border-[#A3E635] hover:text-[#A3E635]"
            >
              Slow API Checklist
            </Link>
          </div>
        </div>

        <div className="flex justify-center md:justify-end">
          <div className="relative flex h-44 w-44 items-center justify-center overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900/70 p-3 shadow-[0_0_40px_rgba(163,230,53,0.12)] sm:h-56 sm:w-56">
            {!imgError ? (
              <Image
                src="/logo.png"
                alt="software.bhidu character"
                width={224}
                height={224}
                priority
                className="h-full w-full rounded-xl object-contain"
                onError={() => setImgError(true)}
              />
            ) : (
              <div className="font-terminal text-center text-xs text-zinc-400">
                <p className="text-lg font-bold text-[#A3E635]">&gt;_</p>
                <p className="mt-1">Add /public/logo.png</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
