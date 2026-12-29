const STEPS = [
  { title: "Measure first", detail: "Find the slow part before you change any code." },
  { title: "Add the right index", detail: "Run EXPLAIN ANALYZE on the slowest query." },
  { title: "Remove N+1 queries", detail: "Load relations in one batch, not inside a loop." },
  { title: "Cache hot reads", detail: "Give every cached value a TTL." },
  { title: "Size the connection pool", detail: "Stop requests queuing for a connection." },
];

export function SlowApiPath() {
  return (
    <ol className="lg:grid lg:grid-cols-5">
      {STEPS.map(({ title, detail }, index) => (
        <li
          key={title}
          className="relative pb-8 pl-16 before:absolute before:top-0 before:bottom-0 before:left-[21px] before:w-1 before:bg-chalk last:pb-0 last:before:hidden lg:pt-16 lg:pr-6 lg:pb-0 lg:pl-0 lg:before:top-[21px] lg:before:right-0 lg:before:bottom-auto lg:before:left-0 lg:before:h-1 lg:before:w-auto"
        >
          <span
            aria-hidden="true"
            className="absolute top-0 left-0 flex size-11 items-center justify-center rounded-full border-4 border-chalk bg-brand text-board text-xl font-extrabold"
          >
            {index + 1}
          </span>
          <h3 className="pt-2 text-xl leading-snug font-semibold lg:pt-0">{title}</h3>
          <p className="mt-1 text-lg leading-snug text-mist">{detail}</p>
        </li>
      ))}
    </ol>
  );
}
