import type { Metadata } from "next";
import Image from "next/image";
import logo from "@/assets/logo.png";
import { PageHeader } from "@/components/PageHeader";
import { INSTAGRAM_URL, YOUTUBE_URL } from "@/lib/site";

const PORTFOLIO_ABOUT_URL = "https://mukesh-suthar.vercel.app/about";

export const metadata: Metadata = {
  title: "About",
  description:
    "About software.bhidu and Mukesh Suthar — desi backend engineering, system design, and protocol reels in Hinglish.",
};

export default function AboutPage() {
  return (
    <section className="mx-auto max-w-6xl space-y-16 px-4 py-12 sm:px-6 sm:py-16">
      <div className="grid items-center gap-10 lg:grid-cols-[1fr_auto] lg:gap-16">
        <div>
          <PageHeader
            title="Hey, I'm Bhidu"
            description="I break down hard backend, system design, protocol, and AI engineering topics in Hinglish — using chai stall, toll naka, Mumbai local, and 'Chalo' ride app metaphors. Zero fluff."
          />
          <div className="flex flex-wrap gap-3">
            <a href={YOUTUBE_URL} target="_blank" rel="noopener noreferrer" className="btn btn-lime">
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
        <div className="hidden w-80 rounded-lg bg-lime px-6 pt-8 lg:block">
          <Image src={logo} alt="Bhidu, the software.bhidu character" sizes="272px" />
        </div>
      </div>

      <div className="border-t border-rule pt-12">
        <p className="led text-lg tracking-wide uppercase">Under the sunglasses</p>
        <h2 className="display mt-2 text-4xl sm:text-6xl">
          Meet <span className="text-accent">Mukesh Suthar</span>
        </h2>
        <p className="mt-4 max-w-3xl text-lg leading-relaxed text-mist sm:text-xl">
          Behind the <span className="font-semibold text-chalk">software.bhidu</span> persona
          is <span className="font-semibold text-chalk">Mukesh Suthar</span> — a Backend Developer
          from Ahmedabad, Gujarat with 2+ years of production experience building multi-tenant SaaS
          platforms, real-time WebSocket systems, and sub-100ms backend architectures.
        </p>

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          <div className="rounded-lg border border-rule bg-panel p-6">
            <h3 className="text-xl font-bold text-accent">Production Experience</h3>
            <ul className="mt-5 space-y-5">
              <li className="border-b border-rule pb-5 last:border-b-0 last:pb-0">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <p className="text-lg font-bold text-chalk">
                    Backend Developer — DevsTree IT Services
                  </p>
                  <span className="led text-sm">Aug 2025 – Present</span>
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
                  <span className="led text-sm">Apr 2023 – Apr 2025</span>
                </div>
                <p className="mt-2 text-mist">
                  Built <span className="font-semibold text-chalk">PraHeal</span>, a multi-tenant SaaS
                  CRM serving 20+ healthcare clinics with isolated MySQL databases, PHP/Laravel,
                  React.js, Node.js, and automated WhatsApp/SMS workflows.
                </p>
              </li>
            </ul>
          </div>

          <div className="flex flex-col justify-between gap-6 rounded-lg border border-rule bg-panel p-6">
            <div>
              <h3 className="text-xl font-bold text-accent">Stack &amp; Background</h3>
              <dl className="mt-5 space-y-4">
                <div>
                  <dt className="text-sm font-semibold tracking-wide text-mist uppercase">
                    Backend &amp; Real-Time
                  </dt>
                  <dd className="mt-1 text-lg text-chalk">
                    NestJS, Node.js, Laravel, PHP, Socket.io, WebSockets, REST APIs
                  </dd>
                </div>
                <div>
                  <dt className="text-sm font-semibold tracking-wide text-mist uppercase">
                    Databases, Caching &amp; Infra
                  </dt>
                  <dd className="mt-1 text-lg text-chalk">
                    PostgreSQL, MySQL, Redis, Firebase, Docker, Next.js, TypeScript
                  </dd>
                </div>
                <div>
                  <dt className="text-sm font-semibold tracking-wide text-mist uppercase">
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
    </section>
  );
}
