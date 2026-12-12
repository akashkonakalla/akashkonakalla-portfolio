import Link from "next/link";
import { ArrowLeft, Home } from "lucide-react";

export default function NotFound() {
  return (
    <main
      id="main-content"
      className="mx-auto flex min-h-[70vh] max-w-3xl flex-col items-center justify-center px-4 py-20 text-center"
    >
      <p className="font-mono-label text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent-primary)]">
        404 — Page Not Found
      </p>
      <h1 className="mt-3 font-heading text-4xl font-bold tracking-tight text-[var(--text-primary)] sm:text-5xl">
        This page doesn&apos;t exist.
      </h1>
      <p className="mt-4 max-w-md text-base text-[var(--text-secondary)]">
        The link you followed may be broken or the page may have moved. Head back
        to explore Akash Konakalla&apos;s portfolio and projects.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-xl bg-[var(--accent-primary)] px-5 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-95"
        >
          <Home className="h-4 w-4" aria-hidden="true" />
          <span>Back to Home</span>
        </Link>
        <Link
          href="/#projects"
          className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] px-5 py-2.5 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>View Projects</span>
        </Link>
      </div>
    </main>
  );
}
