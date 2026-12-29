/** Dark surface that every docs visual and game sits on. Same look in both themes. */
export function Board({ children }: { children: React.ReactNode }) {
  return (
    <div className="on-board rounded-3xl bg-board p-4 text-lg text-chalk [--focus-ring:var(--color-led)] sm:p-6">
      {children}
    </div>
  );
}
