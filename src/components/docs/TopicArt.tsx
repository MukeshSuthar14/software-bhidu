/** One pictogram per docs topic, drawn in the board colors. */
const ART: Record<string, React.ReactNode> = {
  // A table where one UPDATE hit every row but one
  "backend-tips": (
    <>
      {[18, 42, 66, 90].map((y, row) => (
        <g key={y}>
          <rect x="20" y={y} width="24" height="16" rx="2" className="fill-rule" />
          <rect x="50" y={y} width="90" height="16" rx="2" className={row === 2 ? "fill-led" : "fill-alert"} />
        </g>
      ))}
    </>
  ),
  // Response-time bars, longest first
  "api-mistakes": (
    <>
      <rect x="20" y="18" width="120" height="16" rx="2" className="fill-alert" />
      <rect x="20" y="42" width="72" height="16" rx="2" className="fill-brand" />
      <rect x="20" y="66" width="40" height="16" rx="2" className="fill-brand" />
      <rect x="20" y="90" width="12" height="16" rx="2" className="fill-led" />
    </>
  ),
  // Load balancer fanning out to servers
  "chalo-system-design": (
    <>
      <path d="M36 62 122 24M36 62h86M36 62l86 38" strokeWidth="4" className="stroke-chalk" />
      <circle cx="36" cy="62" r="16" className="fill-brand" />
      {[12, 50, 88].map((y) => (
        <rect key={y} x="110" y={y} width="32" height="24" rx="4" className="fill-led" />
      ))}
    </>
  ),
  // Handshake: there, back, there
  protocols: (
    <>
      <path d="M24 14v96M136 14v96" strokeWidth="6" className="stroke-brand" />
      <path d="m30 28 96 14m-10-9 10 9-12 6M130 58 34 72m10-9-10 9 12 6M30 88l96 14m-10-9 10 9-12 6" fill="none" strokeWidth="4" className="stroke-led" />
    </>
  ),
  // The loss valley
  "ai-engineering": (
    <>
      <path d="M16 14c22 120 106 120 128 0" fill="none" strokeWidth="5" className="stroke-chalk" />
      <circle cx="32" cy="48" r="5" className="fill-brand" />
      <circle cx="48" cy="76" r="5" className="fill-brand" />
      <circle cx="80" cy="94" r="11" className="fill-led" />
    </>
  ),
  // Rented flats, some lights on
  cloud: (
    <>
      <rect x="42" y="10" width="76" height="102" rx="4" className="fill-rule" />
      {[20, 43, 66, 89].flatMap((y, row) =>
        [51, 73, 95].map((x, column) => (
          <rect key={`${x}-${y}`} x={x} y={y} width="14" height="14" className={(row + column) % 3 ? "fill-board" : "fill-led"} />
        ))
      )}
    </>
  ),
};

export function TopicArt({ slug }: { slug: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 160 124" className="on-board w-full rounded-3xl bg-board">
      {ART[slug]}
    </svg>
  );
}
