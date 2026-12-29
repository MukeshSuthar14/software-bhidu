/* Small animated pictures for <Solve>, drawn in a 400 by 200 viewBox. Each has a broken and a
   solved version. The s-* classes are in bhidu.css; without motion everything stays where drawn. */

interface SceneProps {
  isSolved?: boolean;
}

/** Moves its children from (x, y) to (tx, ty), relative to where they are drawn. */
function Go({ x = 0, y = 0, tx = 0, ty = 0, seconds = 2.6, delay = 0, children }: {
  x?: number; y?: number; tx?: number; ty?: number; seconds?: number; delay?: number; children: React.ReactNode;
}) {
  const style = {
    "--x": `${x}px`, "--y": `${y}px`, "--tx": `${tx}px`, "--ty": `${ty}px`, "--s": `${seconds}s`, "--d": `${delay}s`,
  } as React.CSSProperties;
  return <g className="s-go" style={style}>{children}</g>;
}

function Label({ x, y, size = 16, color = "fill-chalk", children }: {
  x: number; y: number; size?: number; color?: string; children: React.ReactNode;
}) {
  return <text x={x} y={y} fontSize={size} textAnchor="middle" className={color}>{children}</text>;
}

function Face({ x, y, r = 20, mood }: { x: number; y: number; r?: number; mood: "happy" | "sad" | "sleep" }) {
  return (
    <g>
      <circle cx={x} cy={y} r={r} className="fill-brand" />
      {mood === "sleep" ? (
        <path d={`M${x - r * 0.6} ${y - 3}h${r * 0.4}M${x + r * 0.2} ${y - 3}h${r * 0.4}`} strokeWidth="2.5" className="stroke-board" />
      ) : (
        <>
          <circle cx={x - r * 0.35} cy={y - r * 0.2} r={r * 0.13} className="fill-board" />
          <circle cx={x + r * 0.35} cy={y - r * 0.2} r={r * 0.13} className="fill-board" />
        </>
      )}
      <path
        d={`M${x - r * 0.4} ${y + r * (mood === "sad" ? 0.55 : 0.3)}q${r * 0.4} ${r * (mood === "sad" ? -0.45 : 0.45)} ${r * 0.8} 0`}
        fill="none" strokeWidth="2.5" strokeLinecap="round" className="stroke-board"
      />
    </g>
  );
}

function Db({ x, y, tone = "fill-led", scale = 1 }: { x: number; y: number; tone?: string; scale?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <path d="M-28-22v44c0 14 56 14 56 0v-44Z" className={tone} />
      <ellipse cy="-22" rx="28" ry="10" className={tone} />
      <path d="M-28-22c0 14 56 14 56 0M-28 0c0 14 56 14 56 0" fill="none" strokeWidth="2.5" className="stroke-board" />
    </g>
  );
}

function Phone({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <rect x={x - 22} y={y - 38} width="44" height="76" rx="8" className="fill-chalk" />
      <rect x={x - 17} y={y - 30} width="34" height="56" rx="3" className="fill-board" />
    </g>
  );
}

function Server({ x, y, tone = "fill-led" }: { x: number; y: number; tone?: string }) {
  return (
    <g>
      {[-30, -8, 14].map((dy) => (
        <g key={dy}>
          <rect x={x - 30} y={y + dy} width="60" height="18" rx="4" className={tone} />
          <circle cx={x + 20} cy={y + dy + 9} r="3" className="fill-board" />
        </g>
      ))}
    </g>
  );
}

/** Rider sends a fake ₹1 fare from the app */
export function FakeFare({ isSolved = false }: SceneProps) {
  return (
    <>
      <path d="M80 100h240" strokeWidth="3" strokeDasharray="6 8" className="stroke-rule" />
      <Phone x={58} y={100} />
      <Label x={58} y={104} color="fill-alert">₹1</Label>
      <Label x={58} y={160}>Rider</Label>
      <Go x={-60} tx={isSolved ? 40 : 90} seconds={2.4}>
        <rect x="160" y="80" width="52" height="36" rx="6" className={isSolved ? "fill-rule" : "fill-alert"} />
        <Label x={186} y={104} color={isSolved ? "fill-chalk" : "fill-board"}>{isSolved ? "Ride" : "₹1"}</Label>
      </Go>
      <g className={isSolved ? "" : "s-shake"}><Server x={340} y={98} tone={isSolved ? "fill-led" : "fill-alert"} /></g>
      <Label x={340} y={160}>Server</Label>
      {isSolved ? (
        <g className="s-in">
          <rect x="296" y="18" width="88" height="34" rx="10" className="fill-led" />
          <Label x={340} y={42} size={20} color="fill-board">₹249</Label>
        </g>
      ) : (
        <Label x={340} y={44} color="fill-alert">₹1? OK!</Label>
      )}
    </>
  );
}

/** Ten times more readers on one database */
export function ReadRush({ isSolved = false }: SceneProps) {
  const targets = isSolved ? [46, 100, 154] : [100, 100, 100];
  return (
    <>
      {targets.flatMap((target, lane) =>
        [0, 1].map((copy) => (
          <Go key={`${lane}-${copy}`} x={-110} tx={isSolved ? 110 : 60} ty={0} seconds={isSolved ? 1.5 : 3.2} delay={lane * -0.5 - copy * 0.8}>
            <circle cx={170 - copy * 34} cy={isSolved ? target : 60 + lane * 40} r="10" className="fill-brand" />
          </Go>
        ))
      )}
      {isSolved ? (
        [46, 100, 154].map((y, copy) => (
          <g key={y} className="s-in" style={{ "--d": `${copy * 0.18}s` } as React.CSSProperties}><Db x={320} y={y} scale={0.8} /></g>
        ))
      ) : (
        <g className="s-shake"><Db x={310} y={96} tone="fill-alert" scale={1.6} /></g>
      )}
      <Label x={70} y={186}>Reads × 10</Label>
      <Label x={310} y={196} size={14}>{isSolved ? "3 copies" : "1 database"}</Label>
    </>
  );
}

/** Checking every row to find one name */
export function RowHunt({ isSolved = false }: SceneProps) {
  const names = ["asha", "imran", "raj", "meera", "john", "hari"];
  return (
    <>
      {names.map((name, row) => {
        const isHari = name === "hari";
        return (
          <g key={name}>
            <rect x="150" y={14 + row * 29} width="150" height="24" rx="5" className={isHari && isSolved ? "fill-led" : "fill-rule"} />
            <Label x={225} y={31 + row * 29} color={isHari && isSolved ? "fill-board" : "fill-chalk"}>{name}</Label>
          </g>
        );
      })}
      {isSolved ? (
        <g className="s-in">
          <path d="M60 60C60 172 90 172 138 172m-12-9 12 9-12 9" fill="none" strokeWidth="5" strokeLinecap="round" className="stroke-led" />
          <rect x="22" y="22" width="80" height="38" rx="8" className="fill-led" />
          <Label x={62} y={47} color="fill-board">Index</Label>
        </g>
      ) : (
        <Go y={-72} ty={74} seconds={5}>
          <circle cx="122" cy="98" r="16" fill="none" strokeWidth="5" className="stroke-alert" />
          <path d="M111 110 96 126" strokeWidth="7" strokeLinecap="round" className="stroke-alert" />
        </Go>
      )}
      <Label x={350} y={98} size={20} color={isSolved ? "fill-led" : "fill-alert"}>{isSolved ? "4 ms" : "3.2 s"}</Label>
      <Label x={350} y={122} size={14}>{isSolved ? "seedha hari" : "ek ek row"}</Label>
    </>
  );
}

/** One request holds the connection while it sends an email */
export function PoolJam({ isSolved = false }: SceneProps) {
  return (
    <>
      <rect x="270" y="30" width="104" height="120" rx="8" className={isSolved ? "fill-led" : "fill-alert"} />
      <rect x="284" y="46" width="76" height="104" rx="4" className="fill-board" />
      <Label x={322} y={172}>DB connection</Label>
      {isSolved ? (
        <Label x={322} y={104} size={20} color="fill-led">50 ms</Label>
      ) : (
        <>
          <Face x={322} y={92} mood="sleep" />
          <Label x={322} y={136} size={14}>email...</Label>
        </>
      )}
      {[0, 1, 2, 3].map((place) =>
        isSolved ? (
          <Go key={place} x={-120} tx={90} seconds={2} delay={place * -0.5}><Face x={190} y={100} mood="happy" /></Go>
        ) : (
          <g key={place} className="s-wobble" style={{ animationDelay: `${place * -0.2}s` }}><Face x={222 - place * 52} y={112} mood="sad" /></g>
        )
      )}
      {!isSolved && <Label x={140} y={62} color="fill-alert">Kitna time, bhai?</Label>}
      {isSolved && (
        <g className="s-in">
          <rect x="24" y="20" width="126" height="34" rx="8" className="fill-rule" />
          <Label x={87} y={43}>Email: queue</Label>
        </g>
      )}
    </>
  );
}

/** ATM and phone take the same ₹500 */
export function DoubleSpend({ isSolved = false }: SceneProps) {
  return (
    <>
      <Label x={62} y={56}>ATM</Label>
      <Label x={62} y={156}>Phone</Label>
      <path d="M90 52 165 86M90 152 165 114" strokeWidth="3" strokeDasharray="6 7" className="stroke-rule" />
      <rect x="168" y="66" width="104" height="68" rx="10" className={isSolved ? "fill-led" : "fill-alert"} />
      <Label x={220} y={95} color="fill-board">Balance</Label>
      <Label x={220} y={120} size={20} color="fill-board">{isSolved ? "₹0" : "₹0?"}</Label>
      {!isSolved && <Label x={220} y={164} color="fill-alert">₹1,000 gaya!</Label>}
      <Go x={-50} tx={44} y={10} ty={-14}><rect x="290" y="44" width="58" height="30" rx="5" className="fill-led" /><Label x={319} y={65} color="fill-board">₹500</Label></Go>
      {isSolved ? (
        <>
          <g className="s-in">
            <path d="M118 128v-10a14 14 0 0 1 28 0v10" fill="none" strokeWidth="6" className="stroke-brand" />
            <rect x="110" y="126" width="44" height="34" rx="6" className="fill-brand" />
          </g>
          <Label x={300} y={172} size={14}>Phone: line mein ruk</Label>
        </>
      ) : (
        <Go x={-50} tx={44} y={-10} ty={14}><rect x="290" y="126" width="58" height="30" rx="5" className="fill-alert" /><Label x={319} y={147} color="fill-board">₹500</Label></Go>
      )}
    </>
  );
}

/** A staging test sweeps away production logins */
export function KeySweep({ isSolved = false }: SceneProps) {
  return (
    <>
      <Label x={70} y={30}>Staging test</Label>
      <g className="s-wobble">
        <path d="M92 44 70 130" strokeWidth="6" strokeLinecap="round" className="stroke-brand" />
        <path d="M52 124h38l8 40H40Z" className="fill-brand" />
      </g>
      {isSolved ? (
        <>
          <Go tx={120} ty={-40}><rect x="110" y="130" width="112" height="32" rx="6" className="fill-rule" /><Label x={166} y={151}>stg:101</Label></Go>
          <rect x="236" y="50" width="140" height="44" rx="8" className="fill-led" />
          <Label x={306} y={78} size={18} color="fill-board">prod:101</Label>
          <Face x={306} y={138} r={24} mood="happy" />
        </>
      ) : (
        <>
          {[0, 1, 2].map((key) => (
            <Go key={key} tx={150} ty={-10 - key * 30} seconds={2.2} delay={key * -0.7}>
              <rect x="120" y={76 + key * 30} width="92" height="26" rx="5" className="fill-alert" />
              <Label x={166} y={95 + key * 30} color="fill-board">sess:101</Label>
            </Go>
          ))}
          <g className="s-shake"><Face x={326} y={80} r={28} mood="sad" /></g>
          <Label x={326} y={136} color="fill-alert">Logout?!</Label>
          <Label x={326} y={158} size={14}>asli user</Label>
        </>
      )}
    </>
  );
}

/** The password travels on an open postcard */
export function PostcardSpy({ isSolved = false }: SceneProps) {
  return (
    <>
      <Phone x={46} y={120} />
      <Server x={356} y={120} />
      <path d="M76 130h244" strokeWidth="3" strokeDasharray="6 8" className="stroke-rule" />
      <Go x={-86} tx={90} seconds={3.4}>
        <rect x="150" y="106" width="96" height="48" rx="5" className={isSolved ? "fill-led" : "fill-chalk"} />
        {isSolved ? (
          <>
            <path d="m152 108 46 28 46-28" fill="none" strokeWidth="3" className="stroke-board" />
            <circle cx="198" cy="136" r="9" className="fill-alert" />
          </>
        ) : (
          <Label x={198} y={136} color="fill-board">chai123</Label>
        )}
      </Go>
      <g className={isSolved ? "" : "s-pulse"}>
        <path d="M160 48q40-38 80 0-40 38-80 0Z" className="fill-chalk" />
        <circle cx="200" cy="48" r={isSolved ? 5 : 13} className="fill-board" />
      </g>
      <Label x={302} y={40} color={isSolved ? "fill-led" : "fill-alert"}>{isSolved ? "9f#x!Q? Huh?" : "Mil gaya!"}</Label>
      <Label x={302} y={60} size={14}>Wi-Fi hacker</Label>
    </>
  );
}

/** The app keeps asking whether a message came */
export function AreWeThereYet({ isSolved = false }: SceneProps) {
  return (
    <>
      <Phone x={46} y={104} />
      <g className={isSolved ? "" : "s-shake"}><Server x={354} y={104} tone={isSolved ? "fill-led" : "fill-alert"} /></g>
      {isSolved ? (
        <>
          <path d="M72 104h248" strokeWidth="14" strokeLinecap="round" className="stroke-rule" />
          <path d="M72 104h248" strokeWidth="4" className="stroke-led" />
          <Go x={100} tx={-100} seconds={2.4}><rect x="152" y="82" width="96" height="42" rx="12" className="fill-led" /><Label x={200} y={109} color="fill-board">Hi bhidu!</Label></Go>
          <Label x={200} y={170}>Line khuli hai</Label>
        </>
      ) : (
        <>
          {[0, 1].map((ask) => (
            <Go key={ask} x={-90} tx={80} seconds={1.8} delay={ask * -0.9}><rect x="156" y="46" width="88" height="34" rx="12" className="fill-alert" /><Label x={200} y={68} size={14} color="fill-board">Aaya kya?</Label></Go>
          ))}
          {[0, 1].map((ask) => (
            <Go key={ask} x={80} tx={-90} seconds={1.8} delay={ask * -0.9 - 0.3}><rect x="166" y="124" width="68" height="32" rx="12" className="fill-rule" /><Label x={200} y={146}>Nahi.</Label></Go>
          ))}
        </>
      )}
    </>
  );
}

/** Three AI apps, four tools, and wires everywhere */
export function WireMess({ isSolved = false }: SceneProps) {
  const apps = [40, 100, 160];
  const tools = [30, 77, 123, 170];
  return (
    <>
      <g strokeWidth="3" className={isSolved ? "stroke-led" : "stroke-alert"} fill="none">
        {isSolved ? (
          <>
            {apps.map((y) => <path key={y} d={`M60 ${y} 200 100`} />)}
            {tools.map((y) => <path key={y} d={`M200 100 340 ${y}`} />)}
          </>
        ) : (
          apps.flatMap((from, a) =>
            tools.map((to, t) => (
              <path key={`${from}-${to}`} className="s-blink" style={{ "--d": `${(a * 4 + t) * -0.23}s` } as React.CSSProperties}
                d={`M60 ${from}C${150 + t * 20} ${from + 60 - a * 50} ${210 - a * 20} ${to - 50 + t * 30} 340 ${to}`} />
            ))
          )
        )}
      </g>
      {apps.map((y) => <Face key={y} x={46} y={y} r={18} mood={isSolved ? "happy" : "sad"} />)}
      {tools.map((y) => <rect key={y} x="336" y={y - 15} width="34" height="30" rx="6" className="fill-chalk" />)}
      {isSolved && (
        <g className="s-in">
          <rect x="160" y="72" width="80" height="56" rx="12" className="fill-led" />
          <Label x={200} y={109} size={26} color="fill-board">MCP</Label>
        </g>
      )}
      {!isSolved && <g className="s-shake"><rect x="140" y="82" width="120" height="36" rx="8" className="fill-board" /><Label x={200} y={107} size={20} color="fill-alert">12 taar!</Label></g>}
    </>
  );
}

/** Everyone went home, the VM is still on */
export function MidnightMeter({ isSolved = false }: SceneProps) {
  return (
    <>
      <path d="M58 26a24 24 0 1 0 24 34 20 20 0 0 1-24-34Z" className="fill-brand" />
      <Face x={90} y={134} r={28} mood="sleep" />
      <Go ty={-40} tx={20} seconds={2.4}><Label x={136} y={110} size={20}>Zzz</Label></Go>
      <g className={isSolved ? "" : "s-shake"}><Server x={250} y={120} tone={isSolved ? "fill-rule" : "fill-alert"} /></g>
      <Label x={250} y={176}>{isSolved ? "VM band" : "VM chalu"}</Label>
      {isSolved ? (
        <Label x={340} y={110} size={26} color="fill-led">₹0</Label>
      ) : (
        [0, 1, 2, 3].map((note) => (
          <Go key={note} y={30} ty={-90} tx={note % 2 ? 40 : 10} seconds={2} delay={note * -0.5}>
            <rect x="288" y="92" width="50" height="26" rx="4" className="fill-led" />
            <Label x={313} y={111} color="fill-board">₹80</Label>
          </Go>
        ))
      )}
    </>
  );
}

/** Carrying the whole stack when only code was needed */
export function HeavyStack({ isSolved = false }: SceneProps) {
  const boxes = ["OS", "Runtime", "Server"];
  return (
    <>
      <path d="M10 184h380" strokeWidth="3" className="stroke-rule" />
      <Face x={90} y={150} r={30} mood={isSolved ? "happy" : "sad"} />
      <g className={isSolved ? "" : "s-wobble"}>
        {!isSolved && boxes.map((box, level) => (
          <g key={box}>
            <rect x="46" y={92 - level * 28} width="88" height="26" rx="5" className="fill-alert" />
            <Label x={90} y={111 - level * 28} color="fill-board">{box}</Label>
          </g>
        ))}
        <rect x="52" y={isSolved ? 92 : 8} width="76" height="26" rx="5" className="fill-led" />
        <Label x={90} y={isSolved ? 111 : 27} color="fill-board">Code</Label>
      </g>
      {isSolved ? (
        <g className="s-in">
          <path d="M226 168a30 30 0 0 1-3-60 46 46 0 0 1 86-14 36 36 0 0 1 38 74Z" className="fill-chalk" />
          {boxes.map((box, index) => <Label key={box} x={286} y={118 + index * 19} color="fill-board">{box}</Label>)}
          <Label x={286} y={60}>Provider sambhaalega</Label>
        </g>
      ) : (
        <Label x={270} y={110} size={20} color="fill-alert">Kamar gayi!</Label>
      )}
    </>
  );
}
