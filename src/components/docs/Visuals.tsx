/* Static pictures for the docs. They render on a <Board>, usually as the two sides of a <Toggle>. */

function Verdict({ isGood, children }: { isGood: boolean; children: React.ReactNode }) {
  return (
    <p className={`mt-5 text-xl leading-snug font-semibold ${isGood ? "text-led" : "text-alert"}`}>
      {children}
    </p>
  );
}

export function RaceLanes({ hasLock }: { hasLock: boolean }) {
  const steps = hasLock
    ? [
        ["Lock liya, balance ₹500", "Wait kar raha hai"],
        ["₹500 nikale, lock chhoda", "Wait kar raha hai"],
        ["Khatam", "Balance ₹0. Paisa nahi milega"],
      ]
    : [
        ["Balance dekha: ₹500", "Balance dekha: ₹500"],
        ["₹500 nikale", "₹500 nikale"],
        ["Balance = ₹0 likha", "Balance = ₹0 likha"],
      ];

  return (
    <>
      <table className="w-full table-fixed border-separate border-spacing-1.5 text-left">
        <thead>
          <tr>
            <th scope="col" className="led text-2xl">ATM</th>
            <th scope="col" className="led text-2xl">Phone app</th>
          </tr>
        </thead>
        <tbody>
          {steps.map((cells, row) => (
            <tr key={row}>
              {cells.map((cell, column) => (
                <td
                  key={column}
                  className={`rounded-md border-2 px-3 pt-2 pb-1 align-top leading-snug ${
                    cell.startsWith("Wait") ? "border-dashed border-rule text-mist" : "border-rule"
                  }`}
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <Verdict isGood={hasLock}>
        {hasLock
          ? "SELECT ... FOR UPDATE: ek ka kaam poora, tab doosre ka number."
          : "Account mein ₹500 the, bande ne ₹1,000 nikaal liye."}
      </Verdict>
    </>
  );
}

export function RedisKeys({ hasPrefix }: { hasPrefix: boolean }) {
  const keys = hasPrefix
    ? [
        { key: "prod:session:101", note: "Asli user ka login. Safe.", isAlive: true },
        { key: "stg:session:101", note: "Staging test ne yeh delete kiya.", isAlive: false },
      ]
    : [{ key: "session:101", note: "Prod aur staging, dono isi key pe. Test ne delete kar di.", isAlive: false }];

  return (
    <>
      <ul className="space-y-3">
        {keys.map(({ key, note, isAlive }) => (
          <li key={key} className="rounded-2xl border-2 border-rule p-4">
            <p className={`led text-2xl break-all sm:text-3xl ${isAlive ? "" : "text-alert line-through"}`}>
              {key}
            </p>
            <p className="mt-1 text-mist">{note}</p>
          </li>
        ))}
      </ul>
      <Verdict isGood={hasPrefix}>
        {hasPrefix ? "Test chala, prod ko pata bhi nahi chala." : "Test staging pe chala, logout live users hue."}
      </Verdict>
    </>
  );
}

const ROWS = 100;
const TARGET_ROW = 86;
const INDEX_HOPS = [49, 74, TARGET_ROW];

export function RowScan({ hasIndex }: { hasIndex: boolean }) {
  return (
    <>
      <div aria-hidden="true" className="grid grid-cols-10 gap-1 sm:grid-cols-20">
        {Array.from({ length: ROWS }, (_, row) => {
          const isRead = hasIndex ? INDEX_HOPS.includes(row) : row <= TARGET_ROW;
          let color = "bg-rule";
          if (row === TARGET_ROW) color = "bg-led";
          else if (isRead) color = hasIndex ? "bg-brand" : "bg-alert";
          return <span key={row} className={`h-5 rounded-md sm:h-7 ${color}`} />;
        })}
      </div>
      <p className={`led mt-5 text-4xl sm:text-5xl ${hasIndex ? "" : "text-alert"}`}>
        {hasIndex ? "4 ms" : "3,200 ms"}
      </p>
      <Verdict isGood={hasIndex}>
        {hasIndex
          ? "Seedha sahi page pe. Kitaab ke peeche wala index jaisa."
          : "Ek ek row padhi, tab jaake hari wali mili."}
      </Verdict>
    </>
  );
}

const POOL_SIZE = 10;
const BATCHES = 5;

export function PoolQueue({ isShort }: { isShort: boolean }) {
  return (
    <>
      <ol className="space-y-2">
        {Array.from({ length: BATCHES }, (_, batch) => {
          const start = isShort ? `${batch * 50} ms` : `${batch * 8} sec`;
          let color = "bg-brand";
          if (isShort || batch === 0) color = "bg-led";
          else if (batch === BATCHES - 1) color = "bg-alert";
          return (
            <li key={batch} className="grid grid-cols-[5.5rem_1fr] items-center gap-3">
              <span className="led text-xl tabular-nums">{start}</span>
              <span aria-hidden="true" className="flex gap-1.5">
                {Array.from({ length: POOL_SIZE }, (_, dot) => (
                  <span key={dot} className={`aspect-square max-w-7 flex-1 rounded-full ${color}`} />
                ))}
              </span>
            </li>
          );
        })}
      </ol>
      <Verdict isGood={isShort}>
        {isShort
          ? "50 ms ka transaction: aakhri request bhi 200 ms mein number pa gayi."
          : "8 second ka transaction: aakhri 10 requests 32 second line mein. Timeout."}
      </Verdict>
    </>
  );
}

function DbBox({ title, detail, isMain = false }: { title: string; detail: string; isMain?: boolean }) {
  return (
    <div className={`flex-1 rounded-2xl border-2 px-3 pt-3 pb-2 text-center ${isMain ? "border-brand" : "border-led"}`}>
      <p className="led text-2xl">{title}</p>
      <p className="leading-tight text-mist">{detail}</p>
    </div>
  );
}

export function DbCopies({ isSharded }: { isSharded: boolean }) {
  return (
    <>
      {isSharded ? (
        <div className="flex gap-2 sm:gap-3">
          <DbBox title="A-H" detail="Shard 1" />
          <DbBox title="I-P" detail="Shard 2" />
          <DbBox title="Q-Z" detail="Shard 3" />
        </div>
      ) : (
        <div className="space-y-3">
          <DbBox title="A-Z" detail="Primary: saare writes yahan" isMain />
          <div className="flex gap-2 sm:gap-3">
            <DbBox title="A-Z" detail="Copy: reads" />
            <DbBox title="A-Z" detail="Copy: reads" />
            <DbBox title="A-Z" detail="Copy: reads" />
          </div>
        </div>
      )}
      <Verdict isGood>
        {isSharded
          ? "Data itna bada ki ek machine mein na aaye? Phonebook ke tukde kar."
          : "Padhne wale zyada hain? Photocopy karke baant de."}
      </Verdict>
    </>
  );
}

const REQUEST_STOPS = [
  { name: "DNS", detail: "Phonebook: naam diya, IP address mila." },
  { name: "TCP", detail: "Haath milaya: SYN, SYN-ACK, ACK." },
  { name: "TLS", detail: "Lifafa seal. Free Wi-Fi wala hacker bahar." },
  { name: "API Gateway", detail: "Watchman: token check, rate limit." },
  { name: "Server", detail: "Ride book, response wapas." },
];

export function RequestPath() {
  return (
    <ol className="sm:grid sm:grid-cols-5">
      {REQUEST_STOPS.map(({ name, detail }) => (
        <li
          key={name}
          className="relative pb-6 pl-10 before:absolute before:top-3 before:bottom-[-0.75rem] before:left-[9px] before:w-1 before:bg-led last:pb-0 last:before:hidden sm:pt-9 sm:pr-4 sm:pb-0 sm:pl-0 sm:before:top-[9px] sm:before:right-0 sm:before:bottom-auto sm:before:left-0 sm:before:h-1 sm:before:w-auto"
        >
          <span aria-hidden="true" className="absolute top-0.5 left-0 size-[22px] rounded-full border-4 border-led bg-board sm:top-0" />
          <p className="led text-2xl leading-tight">{name}</p>
          <p className="mt-1 leading-snug text-mist">{detail}</p>
        </li>
      ))}
    </ol>
  );
}

export function WireView({ isHttps }: { isHttps: boolean }) {
  const secret = "password=chai123";
  const rows = [
    { who: "Tune bheja", sees: secret, tone: "" },
    {
      who: "Cafe Wi-Fi pe hacker ne dekha",
      sees: isHttps ? "9f#x!Qz7&kL2@vR0" : secret,
      tone: isHttps ? "text-mist" : "text-alert",
    },
    { who: "Server ko mila", sees: secret, tone: "" },
  ];
  return (
    <>
      <dl className="space-y-3">
        {rows.map(({ who, sees, tone }) => (
          <div key={who} className="border-l-4 border-rule pl-4">
            <dt className="text-mist">{who}</dt>
            <dd className={`led text-2xl break-all sm:text-3xl ${tone}`}>{sees}</dd>
          </div>
        ))}
      </dl>
      <Verdict isGood={isHttps}>
        {isHttps ? "Sealed letter: beech mein sirf kachra dikhta hai." : "Postcard: raaste mein jo chahe padh le."}
      </Verdict>
    </>
  );
}

const TICKS = 20;
const MESSAGE_TICKS = [7, 16];

export function ChatTraffic({ isSocket }: { isSocket: boolean }) {
  return (
    <>
      <div
        aria-hidden="true"
        className={`grid grid-cols-10 gap-1.5 sm:grid-cols-20 ${isSocket ? "rounded-2xl bg-rule" : ""}`}
      >
        {Array.from({ length: TICKS }, (_, tick) => {
          const hasMessage = MESSAGE_TICKS.includes(tick);
          let look = isSocket ? "" : "border-2 border-alert";
          if (hasMessage) look = "bg-led";
          return <span key={tick} className={`h-10 rounded-md ${look}`} />;
        })}
      </div>
      <p className={`led mt-5 text-3xl sm:text-4xl ${isSocket ? "" : "text-alert"}`}>
        {isSocket ? "1 connection, 2 messages" : "20 requests, 2 messages"}
      </p>
      <Verdict isGood={isSocket}>
        {isSocket
          ? "Phone line khuli hai. Message aate hi server khud bolega."
          : "\"Message aaya kya?\" 20 baar poocha, 18 baar jawab: nahi."}
      </Verdict>
    </>
  );
}
