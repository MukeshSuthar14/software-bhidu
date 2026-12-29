export default function Loading() {
  return (
    <div
      aria-busy="true"
      aria-label="Loading"
      className="mx-auto w-full max-w-6xl px-4 pt-20 pb-10 motion-safe:animate-pulse sm:px-6"
    >
      <div className="mb-8 h-52 max-w-xl rounded-[28px] bg-panel shadow-ride" />
      <div className="h-[60vh] rounded-[28px] bg-panel shadow-ride" />
    </div>
  );
}
