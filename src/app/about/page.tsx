import type { Metadata } from "next";
import { Sheet } from "@/components/Sheet";
import { DriverCard } from "@/components/sky/DriverCard";
import { INSTAGRAM_URL, YOUTUBE_URL } from "@/lib/site";

const PORTFOLIO_ABOUT_URL = "https://mukesh-suthar.vercel.app/about";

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
          from Ahmedabad, Gujarat with 2+ years of production experience building multi-tenant SaaS
          platforms, real-time WebSocket systems, and sub-100ms backend architectures.
        </p>

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          <div className="rounded-3xl border border-rule bg-panel p-6">
            <h3 className="text-xl font-bold text-accent">Production Experience</h3>
            <ul className="mt-5 space-y-5">
              <li className="border-b border-rule pb-5 last:border-b-0 last:pb-0">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <p className="text-lg font-bold text-chalk">
                    Backend Developer — DevsTree IT Services
                  </p>
                  <span className="font-semibold text-mist">Aug 2025 – Present</span>
                </div>
                <p className="mt-2 text-mist">
                  Building <span className="font-semibold text-chalk">FieldTrack360</span> (multi-tenant
                  SaaS with NestJS &amp; Next.js), real-time Socket.io chat gateways, and GPS tracking
                  filtering pipelines.
                </p>
              </li>
              <li>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <p className="text-lg font-bold text-chalk">
                    Web Developer — WildTigers Technologies
                  </p>
                  <span className="font-semibold text-mist">Apr 2023 – Apr 2025</span>
                </div>
                <p className="mt-2 text-mist">
                  Built <span className="font-semibold text-chalk">PraHeal</span>, a multi-tenant SaaS
                  CRM serving 20+ healthcare clinics with isolated MySQL databases, PHP/Laravel,
                  React.js, Node.js, and automated WhatsApp/SMS workflows.
                </p>
              </li>
            </ul>
          </div>

          <div className="flex flex-col justify-between gap-6 rounded-3xl border border-rule bg-panel p-6">
            <div>
              <h3 className="text-xl font-bold text-accent">Stack &amp; Background</h3>
              <dl className="mt-5 space-y-4">
                <div>
                  <dt className="font-semibold text-mist">
                    Backend &amp; Real-Time
                  </dt>
                  <dd className="mt-1 text-lg text-chalk">
                    NestJS, Node.js, Laravel, PHP, Socket.io, WebSockets, REST APIs
                  </dd>
                </div>
                <div>
                  <dt className="font-semibold text-mist">
                    Databases, Caching &amp; Infra
                  </dt>
                  <dd className="mt-1 text-lg text-chalk">
                    PostgreSQL, MySQL, Redis, Firebase, Docker, Next.js, TypeScript
                  </dd>
                </div>
                <div>
                  <dt className="font-semibold text-mist">
                    Education
                  </dt>
                  <dd className="mt-1 text-lg text-chalk">
                    B.Tech in Information Technology — Silver Oak University, Ahmedabad (2022–2026)
                  </dd>
                </div>
              </dl>
            </div>
            <div className="border-t border-rule pt-4">
              <a
                href={PORTFOLIO_ABOUT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-link text-lg font-semibold text-accent"
              >
                Read full profile on mukesh-suthar.vercel.app
              </a>
            </div>
          </div>
        </div>
      </div>
      </Sheet>
    </>
  );
}
