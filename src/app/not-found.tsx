import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mx-auto flex max-w-2xl flex-col items-start justify-center px-4 py-24 sm:px-6">
      <p className="font-terminal text-sm text-[#A3E635]">404 // NOT_FOUND</p>
      <h1 className="font-terminal mt-2 text-3xl font-bold text-zinc-100 sm:text-4xl">
        &gt; Route not found_
      </h1>
      <p className="mt-3 text-sm text-zinc-400">
        Looks like this endpoint doesn&apos;t exist. Head back to the terminal.
      </p>
      <Link
        href="/"
        className="mt-6 rounded-md bg-[#A3E635] px-4 py-2 font-terminal text-sm font-bold text-[#0B0B0B] transition-opacity hover:opacity-90"
      >
        cd ~
      </Link>
    </section>
  );
}
