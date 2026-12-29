import { Bug, Person, type Act } from "@/components/bhidu/Person";
import { ChaloCar } from "@/components/sky/CityMap";

/** Bhidu plus props. Props share the 620 by 1000 grid of <Person>, so they line up with the hands. */
function Actor({ act, isFlipped = false, props, className = "" }: {
  act: Act; isFlipped?: boolean; props?: React.ReactNode; className?: string;
}) {
  return (
    <div className={`relative h-28 w-fit sm:h-36 ${isFlipped ? "-scale-x-100" : ""} ${className}`}>
      {props && (
        <svg aria-hidden="true" viewBox="0 0 620 1000" className="absolute inset-0 size-full overflow-visible">{props}</svg>
      )}
      <Person act={act} className="relative h-full w-auto" />
    </div>
  );
}

function Line({ children }: { children: string }) {
  return (
    <p className="skit-line absolute bottom-full left-1/2 mb-6 w-max max-w-64 -translate-x-1/2 rounded-2xl border-3 border-rule bg-panel px-4 py-2 text-center text-lg leading-snug font-bold text-chalk shadow-ride">
      {children}
    </p>
  );
}

/** The AI robot from the MCP video, running off with Bhidu's laptop */
function Robot() {
  return (
    <svg aria-hidden="true" viewBox="0 0 300 330" className="skit-hover h-28 w-auto overflow-visible sm:h-34">
      <path d="M40 190 8 130M260 190l32-60" stroke="#9be815" strokeWidth="20" strokeLinecap="round" />
      <path d="M70 150C70 20 230 20 230 150Z" fill="#cdbdf0" opacity="0.6" />
      <path d="M145 52c-40-18-74 20-58 48-14 24 14 48 58 40ZM155 52c40-18 74 20 58 48 14 24-14 48-58 40Z" fill="#ff8fb1" />
      <path d="M104 76q16-8 24 8M106 118q16 6 24-8M196 76q-16-8-24 8M194 118q-16 6-24-8" fill="none" stroke="#c2476f" strokeWidth="7" strokeLinecap="round" />
      <path d="M36 144h228v70c0 50-20 66-60 66H96c-40 0-60-16-60-66Z" fill="#b9a5ff" />
      <rect x="66" y="166" width="168" height="84" rx="30" fill="#1f0d18" />
      <path d="M96 210q14-24 28 0M176 210q14-24 28 0M134 226q16 14 32 0" fill="none" stroke="#9be815" strokeWidth="9" strokeLinecap="round" />
      <g transform="translate(86 -46)">
        <rect width="128" height="74" rx="8" fill="#a8b0c0" />
        <rect x="8" y="8" width="112" height="58" rx="4" fill="#d6daea" />
        <circle cx="64" cy="37" r="12" fill="#ffb400" />
        <path d="M-14 74h156v12H-14Z" fill="#8a93a6" />
      </g>
    </svg>
  );
}

function Clock() {
  return (
    <svg aria-hidden="true" viewBox="0 0 200 200" className="skit-roll h-28 w-auto sm:h-36">
      <circle cx="100" cy="100" r="92" fill="#fff" stroke="#e23d3d" strokeWidth="16" />
      <path d="M100 24v16M100 160v16M24 100h16M160 100h16" stroke="#17131f" strokeWidth="9" strokeLinecap="round" />
      <path d="m54 62 30 14M146 62l-30 14" stroke="#17131f" strokeWidth="9" strokeLinecap="round" />
      <circle cx="72" cy="88" r="9" fill="#17131f" />
      <circle cx="128" cy="88" r="9" fill="#17131f" />
      <path d="M62 138q38-34 76 0Z" fill="#17131f" />
    </svg>
  );
}

function Chappal() {
  return (
    <svg aria-hidden="true" viewBox="0 0 120 60" className="skit-spin mb-14 h-8 w-auto sm:h-10">
      <rect x="4" y="10" width="112" height="40" rx="20" fill="#3a78d8" stroke="#fff" strokeWidth="4" />
      <path d="M92 30 56 14M92 30 56 46" stroke="#fff" strokeWidth="8" strokeLinecap="round" />
    </svg>
  );
}

const BALLOONS = [
  { x: 470, y: -330, color: "#ff2e63" },
  { x: 720, y: -350, color: "#6fc0ea" },
  { x: 595, y: -480, color: "#ffb400" },
];

export interface Skit {
  id: string;
  /** Must match the length of the skit's animation in bhidu.css */
  ms: number;
  scene: React.ReactNode;
}

/** Full-screen gags. To add one, add it here and pick how it moves: skit-right, skit-left, skit-up or skit-stand. */
export const SKITS: Skit[] = [
  {
    id: "bug-chases-bhidu",
    ms: 6_500,
    scene: (
      <div className="skit-right [--ms:6.5s]">
        <Bug className="mb-1 h-14 w-auto sm:h-18" />
        <div className="relative">
          <Line>Production bug! Bhaaag!</Line>
          <Actor act="run" />
        </div>
      </div>
    ),
  },
  {
    id: "bhidu-chases-bug",
    ms: 6_500,
    scene: (
      <div className="skit-left [--ms:6.5s]">
        <Bug className="mb-1 h-12 w-auto -scale-x-100 sm:h-14" />
        <Chappal />
        <div className="relative">
          <Line>Ruk! Aaj tera fix pakka!</Line>
          <Actor act="run" isFlipped />
        </div>
      </div>
    ),
  },
  {
    id: "deadline",
    ms: 6_500,
    scene: (
      <div className="skit-right [--ms:6.5s]">
        <Clock />
        <div className="relative">
          <Line>Deadline aa gayi! Bhaaag!</Line>
          <Actor act="run" />
        </div>
      </div>
    ),
  },
  {
    id: "hotfix-ride",
    ms: 4_500,
    scene: (
      <div className="skit-right [--ms:4.5s]">
        <div className="relative">
          <Line>Side de! Hotfix ja raha hai!</Line>
          <Actor act="wave" className="mx-12 -mb-10 sm:-mb-12" />
          <ChaloCar className="skit-car relative" />
        </div>
      </div>
    ),
  },
  {
    id: "ai-took-my-job",
    ms: 7_000,
    scene: (
      <div className="skit-right [--ms:7s]">
        <div className="relative">
          <Line>Arre! Meri naukri wapas kar!</Line>
          <Actor act="run" />
        </div>
        <Robot />
      </div>
    ),
  },
  {
    id: "node-modules",
    ms: 11_000,
    scene: (
      <div className="skit-right skit-heavy [--ms:11s]">
        <svg aria-hidden="true" viewBox="0 0 260 210" className="skit-drag h-32 w-auto overflow-visible sm:h-44">
          <path d="M250 120 340 104" stroke="#8f4e2a" strokeWidth="6" />
          <path d="M6 24h244v186H6Z" fill="#c98f4e" stroke="#8a5a28" strokeWidth="6" />
          <path d="M108 24h40v186h-40Z" fill="#e8c48c" />
          <rect x="22" y="88" width="212" height="52" rx="6" fill="#fff" />
          <text x="128" y="123" fontSize="27" fontWeight="800" textAnchor="middle" fill="#17131f">node_modules</text>
          <text x="128" y="186" fontSize="24" fontWeight="800" textAnchor="middle" fill="#17131f">4 GB</text>
        </svg>
        <div className="relative">
          <Line>Bas ek npm install kiya tha...</Line>
          <Actor act="pull" />
        </div>
      </div>
    ),
  },
  {
    id: "balloons",
    ms: 9_000,
    scene: (
      <div className="skit-up [--ms:9s]">
        <Actor
          act="hang"
          props={
            <>
              {BALLOONS.map(({ x, y, color }) => (
                <g key={x}>
                  <path d={`M590 307 ${x} ${y + 150}`} stroke="#fff" strokeWidth="8" />
                  <path d={`M${x} ${y + 150}c-70-50-120-110-120-180a120 120 0 0 1 240 0c0 70-50 130-120 180Z`} fill={color} />
                  <ellipse cx={x - 45} cy={y - 60} rx="18" ry="34" fill="#fff" opacity="0.5" />
                </g>
              ))}
            </>
          }
        />
        <p className="skit-line mt-3 w-max rounded-2xl border-3 border-rule bg-panel px-4 py-2 text-lg font-bold text-chalk shadow-ride">
          Server down, main up!
        </p>
      </div>
    ),
  },
  {
    id: "cloud-bill",
    ms: 7_000,
    scene: (
      <div className="skit-stand [--ms:7s]">
        <div className="skit-squash">
          <Actor act="wave" />
        </div>
        <svg aria-hidden="true" viewBox="0 0 260 170" className="skit-bill absolute bottom-3 left-1/2 w-44 overflow-visible sm:w-56">
          <path d="M4 4h252v150l-21 14-21-14-21 14-21-14-21 14-21-14-21 14-21-14-21 14-21-14-21 14-20-14Z" fill="#fff" stroke="#17131f" strokeWidth="6" strokeLinejoin="round" />
          <text x="130" y="52" fontSize="30" fontWeight="800" textAnchor="middle" fill="#17131f">CLOUD BILL</text>
          <text x="130" y="112" fontSize="50" fontWeight="800" textAnchor="middle" fill="#c2123f">₹57,600</text>
        </svg>
        <div className="skit-late absolute bottom-44 left-1/2 sm:bottom-52">
          <Line>Free trial bola tha na?!</Line>
        </div>
      </div>
    ),
  },
];
