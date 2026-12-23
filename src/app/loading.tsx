export default function Loading() {
  return (
    <section
      aria-busy="true"
      aria-label="Loading"
      className="mx-auto max-w-6xl px-4 py-12 motion-safe:animate-pulse sm:px-6 sm:py-16"
    >
      <div className="mb-14 h-16 w-64 rounded-md bg-panel" />
      <div className="grid gap-x-5 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }, (_, index) => (
          <div key={index}>
            <div className="aspect-video rounded-md bg-panel" />
            <div className="mt-3 h-5 w-3/4 rounded-sm bg-panel" />
          </div>
        ))}
      </div>
    </section>
  );
}
