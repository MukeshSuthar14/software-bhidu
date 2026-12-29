export type Act = "idle" | "wave" | "dance" | "faint" | "shock" | "jump" | "run" | "pull" | "hang" | "chai" | "coffee" | "watch" | "code";

interface PersonProps {
  act?: Act;
  isTalking?: boolean;
  className?: string;
}

/**
 * Bhidu, full body, redrawn from the MCP video. Every moving part is its own group;
 * bhidu.css animates them by `data-act` and dresses them by the weather on <html>.
 */
export function Person({ act = "idle", isTalking = false, className = "" }: PersonProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 620 1000"
      data-act={act}
      data-talking={isTalking || undefined}
      className={`person overflow-visible ${className}`}
    >
      <ellipse cx="298" cy="966" rx="225" ry="30" fill="#17131f" opacity="0.28" />
      <g className="p-all">
        <g className="p-leg p-leg-left">
          <path d="M216 790h74v150h-79Z" fill="#fdf1df" />
          <path d="M190 966c5-31 50-38 100-32v32Z" fill="#8f4e2a" />
        </g>
        <g className="p-leg p-leg-right">
          <path d="M305 790h75l3 150h-78Z" fill="#fdf1df" />
          <path d="M305 966v-32c50-6 95 1 101 32Z" fill="#8f4e2a" />
        </g>
        <g className="p-arm-left">
          <circle cx="112" cy="724" r="39" fill="#e3a57a" />
          <path d="M160 466C95 505 65 590 74 706l80 10Z" fill="#d98a0b" />
        </g>
        <g className="p-kurta">
          <path d="M298 420c-58 0-133 10-148 60L117 800q181 42 362 0L447 480c-17-50-91-60-149-60Z" fill="#f59f0a" />
          <path d="M279 440h37v193h-37Z" fill="#fdf1df" />
          {[466, 532, 597].map((y) => <circle key={y} cx="298" cy={y} r="11" fill="#1f0d18" />)}
        </g>
        <path d="M251 380h94v64h-94Z" fill="#c98a5b" />

        <g className="p-head">
          <circle cx="133" cy="242" r="32" fill="#cf8f62" />
          <circle cx="461" cy="242" r="32" fill="#cf8f62" />
          <ellipse cx="298" cy="240" rx="158" ry="152" fill="#e3a57a" />
          <path d="M146 222C146 100 215 40 298 40s152 60 153 182c-32-70-90-102-153-102S178 150 146 222Z" fill="#101828" />
          <g className="p-eyes" fill="#1f0d18">
            <circle cx="233" cy="236" r="18" />
            <circle cx="362" cy="236" r="18" />
          </g>
          <path className="p-eyes-shut" d="M208 236q25 22 50 0M337 236q25 22 50 0" fill="none" stroke="#1f0d18" strokeWidth="10" strokeLinecap="round" />
          <circle className="p-nose" cx="298" cy="282" r="20" fill="#f2545b" />
          <path className="p-smile" d="M258 356q40 32 80 0" fill="none" stroke="#7a2a10" strokeWidth="14" strokeLinecap="round" />
          <ellipse className="p-mouth" cx="298" cy="362" rx="30" ry="28" fill="#7a2a10" />
          <path d="M223 318c37-30 112-30 150 0-28 27-58 22-75 10-17 12-47 17-75-10Z" fill="#101828" />
          <g className="p-glasses">
            <path d="M270 228h56" stroke="#101828" strokeWidth="14" />
            {[176, 319].map((x) => (
              <g key={x}>
                <rect x={x} y="200" width="102" height="68" rx="16" fill="#101828" />
                <rect x={x + 12} y="209" width="42" height="11" rx="5" fill="#a8adba" />
              </g>
            ))}
            <path className="p-code-glow" d="M188 232h40M188 250h62M331 232h58M331 250h34" stroke="#7be495" strokeWidth="8" strokeLinecap="round" strokeDasharray="22 10" />
          </g>
          <g className="wear wear-winter">
            <circle cx="298" cy="-34" r="36" fill="#fff" />
            <path d="M136 132C136 20 220-14 298-14S460 20 460 132Z" fill="#e23d5b" />
            <path d="M160 84h278M196 40h204" stroke="#fff" strokeWidth="14" strokeDasharray="22 18" />
            <rect x="122" y="108" width="352" height="52" rx="26" fill="#fff" />
          </g>
          <g className="p-flower">
            {[0, 72, 144, 216, 288].map((turn) => (
              <circle key={turn} cx="452" cy="146" r="22" fill="#ff8fb1" transform={`rotate(${turn} 452 172)`} />
            ))}
            <circle cx="452" cy="172" r="16" fill="#ffd36b" />
          </g>
          <path className="p-leaf" d="M250 40c10-60 70-70 120-50-10 50-60 76-120 50Zm0 0 80-32" fill="#d9822b" stroke="#8f4e2a" strokeWidth="6" />
          <g className="p-sweat" fill="#4cb8f0">
            <path d="M120 130c18 26 22 34 22 44a22 22 0 0 1-44 0c0-10 4-18 22-44Z" />
            <path d="M480 100c18 26 22 34 22 44a22 22 0 0 1-44 0c0-10 4-18 22-44Z" />
          </g>
          <g className="p-paper">
            <path d="m140 130 300-24 26 250-310 26Z" fill="#f4efe2" stroke="#b9b09c" strokeWidth="6" />
            <path d="m176 190 240-20" stroke="#1f0d18" strokeWidth="22" />
            <path d="m182 236 100-8m-96 44 100-8m-96 44 100-8m40-86 100-8m-96 44 100-8m-96 44 100-8" stroke="#8b8474" strokeWidth="9" />
          </g>
        </g>

        <g className="wear wear-winter">
          <path d="M216 398c50 34 114 34 164 0l22 62c-62 42-146 42-208 0Z" fill="#e23d5b" />
          <path d="M340 430h66l18 170h-74Z" fill="#c22c49" />
          <path d="M352 560h66M349 528h66" stroke="#fff" strokeWidth="12" />
        </g>
        <g className="wear wear-rain p-umbrella">
          <path d="M600-150V420" stroke="#1f0d18" strokeWidth="14" strokeLinecap="round" />
          <g className="p-canopy">
            <path d="M80 10C110-130 320-200 600-190S960-70 980 10c-40-30-90-30-125 0-40-36-90-36-130 0-38-36-88-36-125 0-40-36-90-36-130 0-40-36-90-36-130 0-40-36-90-36-130 0-35-30-90-30-130 0Z" fill="#ff2e63" />
            <path d="M600-190C510-150 470-80 470 10c40-36 90-36 130 0 37-36 87-36 125 0C725-80 690-150 600-190Z" fill="#ffb400" />
          </g>
        </g>
        <BentArm />
        <Desk />
        <g className="p-arm">
          <path d="M414 468c55 0 118 92 148 190l-58 34c-45-50-92-104-94-172Z" fill="#d98a0b" />
          <circle cx="547" cy="702" r="39" fill="#e3a57a" />
        </g>
      </g>
      <g className="p-stars" fill="#ffb400">
        {[180, 300, 420].map((x) => <path key={x} d={`m${x}-40 10 24 26 2-20 17 7 25-23-14-23 14 7-25-20-17 26-2Z`} />)}
      </g>
      <g className="p-sleep" fill="none" stroke="#8fb8ff" strokeWidth="14" strokeLinejoin="round">
        <path d="M470 80h50l-50 56h50" />
        <path d="M540-20h66l-66 74h66" />
      </g>
    </svg>
  );
}

/** The arm that lifts a cup or shows the watch. Bhidu's other hand stays free for the umbrella. */
function BentArm() {
  return (
    <g className="p-bent">
      <path d="M172 500 95 632" stroke="#d98a0b" strokeWidth="74" strokeLinecap="round" />
      <g className="p-fore">
        <path d="M95 632 207 462" stroke="#d98a0b" strokeWidth="70" strokeLinecap="round" />
        <g className="p-watch">
          <path d="m134 494 62 41" stroke="#17131f" strokeWidth="38" />
          <circle cx="165" cy="520" r="58" fill="#ffb400" stroke="#17131f" strokeWidth="10" />
          <circle cx="165" cy="520" r="42" fill="#fff" />
          <path className="p-minute" d="M165 520v-33" stroke="#17131f" strokeWidth="9" strokeLinecap="round" />
          <path className="p-hour" d="M165 520h21" stroke="#e23d3d" strokeWidth="9" strokeLinecap="round" />
        </g>
        <g className="p-hold">
          <path className="p-steam" d="M286 316c-16-20 16-34 0-56M322 316c-16-20 16-34 0-56" fill="none" stroke="#fff" strokeWidth="9" strokeLinecap="round" />
          <g className="p-chai" transform="translate(-47 -84) scale(1.2)">
            <path d="M252 346h86l-12 108h-62Z" fill="#fff" stroke="#8a93a6" strokeWidth="5" strokeLinejoin="round" />
            <path d="M258 370h74l-9 78h-56Z" fill="#b8672a" />
            <path d="m278 372 5 74M312 372l-5 74" stroke="#e0a263" strokeWidth="6" />
          </g>
          <g className="p-coffee" transform="translate(-47 -84) scale(1.2)">
            <path d="M252 350h92v84q0 22-22 22h-48q-22 0-22-22Z" fill="#fff" stroke="#8a93a6" strokeWidth="5" />
            <path d="M254 352h88v18h-88Z" fill="#4a2412" />
            <path d="m290 396-14 14 14 14M314 396l14 14-14 14" fill="none" stroke="#ff2e63" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        </g>
        <circle cx="235" cy="420" r="38" fill="#e3a57a" />
      </g>
    </g>
  );
}

/** Table, laptop and typing arms */
function Desk() {
  return (
    <g className="p-desk">
      <g fill="none" stroke="#d98a0b" strokeWidth="70" strokeLinecap="round" strokeLinejoin="round">
        <path d="M172 500 108 640l86-18" />
        <path className="p-type-right" d="m424 500 64 140-86-18" />
      </g>
      <circle className="p-type" cx="222" cy="588" r="36" fill="#e3a57a" />
      <circle className="p-type p-type-right" cx="374" cy="588" r="36" fill="#e3a57a" />
      <path d="M78 770v196M518 770v196" stroke="#6b3a1c" strokeWidth="26" />
      <rect x="150" y="596" width="296" height="150" rx="16" fill="#a8b0c0" stroke="#6d7688" strokeWidth="6" />
      <circle cx="298" cy="670" r="24" fill="#ffb400" />
      <path d="M120 744h356v16H120Z" fill="#6d7688" />
      <path d="M30 758h536v34H30Z" fill="#8f4e2a" />
      <g className="p-symbols" fill="none" stroke="#ff2e63" strokeWidth="13" strokeLinecap="round" strokeLinejoin="round">
        <path d="m70 440-26 26 26 26M112 440l26 26-26 26" />
        <path d="M530 400q-22 0-18 26t-18 22q22 0 18 24t18 24M560 400q22 0 18 26t18 22q-22 0-18 24t-18 24" />
        <path d="M60 330h52M60 356h52" />
      </g>
    </g>
  );
}

/** What runs after Bhidu when production breaks */
export function Bug({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 200 130" className={`bug overflow-visible ${className}`}>
      <path className="bug-legs" d="M60 90 40 122M100 94v32M140 90l20 32M52 60 26 40M148 60l26-20" stroke="#17131f" strokeWidth="9" strokeLinecap="round" />
      <ellipse cx="96" cy="66" rx="66" ry="40" fill="#e23d3d" />
      <path d="M92 27v79" stroke="#17131f" strokeWidth="6" />
      {[[66, 50], [60, 82], [116, 48], [112, 84]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="9" fill="#17131f" />)}
      <circle cx="162" cy="62" r="28" fill="#17131f" />
      <circle cx="170" cy="54" r="9" fill="#fff" />
      <circle cx="173" cy="54" r="4" fill="#e23d3d" />
      <path d="M168 34l16-26M180 42l22-16" stroke="#17131f" strokeWidth="6" strokeLinecap="round" />
    </svg>
  );
}
