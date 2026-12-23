import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[65vh] max-w-3xl flex-col items-center justify-center px-4 pt-28 text-center text-[#1F1F1D]">
      <p className="text-xs font-medium uppercase tracking-[0.25em] text-[#1E3A2F]">
        404 — Page Not Found
      </p>
      <h1 className="mt-3 font-serif text-5xl font-light text-[#1F1F1D]">
        We couldn&apos;t find that page
      </h1>
      <p className="mt-4 max-w-md text-sm text-[#5F5C54]">
        The page you are looking for may have moved or is no longer available.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-4">
        <Link
          href="/"
          className="border border-[#1E3A2F] bg-[#1E3A2F] px-8 py-3 text-xs font-medium uppercase tracking-[0.18em] text-white transition hover:bg-transparent hover:text-[#1E3A2F]"
        >
          Back to Home
        </Link>
        <Link
          href="/menu"
          className="border border-[#1E3A2F]/40 px-8 py-3 text-xs font-medium uppercase tracking-[0.18em] text-[#1F1F1D] transition hover:bg-[#1E3A2F] hover:text-white"
        >
          Explore Menu
        </Link>
      </div>
    </section>
  );
}
