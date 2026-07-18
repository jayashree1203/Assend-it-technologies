import Link from "next/link";

export default function NotFound() {
  return (
    <section className="bg-circuit flex min-h-[70vh] flex-col items-center justify-center bg-ink px-6 text-center text-white">
      <p className="font-mono text-xs uppercase tracking-widest2 text-signal-light">404</p>
      <h1 className="mt-4 font-display text-4xl">This trace leads nowhere.</h1>
      <p className="mt-3 max-w-md text-sm text-white/60">
        The page you&apos;re looking for doesn&apos;t exist or may have moved.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex items-center justify-center rounded-full bg-signal px-6 py-3 text-sm font-medium text-white"
      >
        Back to home
      </Link>
    </section>
  );
}
