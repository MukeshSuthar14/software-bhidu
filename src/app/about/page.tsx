import type { Metadata } from "next";
import { Sheet } from "@/components/Sheet";
import { DriverCard } from "@/components/sky/DriverCard";
import { INSTAGRAM_URL, YOUTUBE_URL } from "@/lib/site";

const PORTFOLIO_ABOUT_URL = "https://mukesh-suthar.vercel.app";

export const metadata: Metadata = {
  title: "About",
  description:
    "About Software Bhidu and Mukesh Suthar — desi backend engineering, system design, and protocol reels in Hinglish.",
};

export default function AboutPage() {
  return (
    <>
      <section className="py-14">
        <div className="mx-auto flex w-full max-w-6xl flex-wrap items-end justify-between gap-x-8 gap-y-14 px-4 sm:px-6">
          <div className="ride-in w-full max-w-xl rounded-[28px] bg-panel p-6 shadow-ride sm:p-8">
            <h1 className="display text-4xl sm:text-[3.25rem]">Hey, I&apos;m Bhidu</h1>
            <p className="mt-3 mb-6 text-lg leading-snug text-mist">
              I break down hard backend, system design, protocol, and AI engineering topics in
              Hinglish — using chai stall, toll naka, Mumbai local, and &apos;Chalo&apos; ride app
              metaphors. Zero fluff.
            </p>
            <div className="flex flex-wrap gap-3">
              <a href={YOUTUBE_URL} target="_blank" rel="noopener noreferrer" className="btn btn-brand">
                Watch on YouTube
              </a>
              <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="btn">
                Follow on Instagram
              </a>
              <a href={PORTFOLIO_ABOUT_URL} target="_blank" rel="noopener noreferrer" className="btn">
                Developer portfolio
              </a>
            </div>
          </div>
          <div className="w-full max-w-85 max-md:mx-auto">
            <DriverCard />
          </div>
        </div>
      </section>

      <Sheet>
      <div>
        <p className="text-lg font-semibold text-mist">Under the sunglasses</p>
        <h2 className="display mt-2 text-4xl sm:text-[2.7rem]">
          Meet <span className="text-accent">Mukesh Suthar</span>
        </h2>
        <p className="mt-4 max-w-3xl text-lg leading-relaxed text-mist sm:text-xl">
          Behind the <span className="font-semibold text-chalk">Software Bhidu</span> persona
          is <span className="font-semibold text-chalk">Mukesh Suthar</span> — a Backend Developer
          from Ahmedabad, Gujarat.
        </p>

        <a
          href={PORTFOLIO_ABOUT_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-brand mt-6 text-center"
        >
          Read full profile on mukesh-suthar.vercel.app
        </a>
      </div>
      </Sheet>
    </>
  );
}
