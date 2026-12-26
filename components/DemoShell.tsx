"use client";

import { ThemeToggle } from "./ui";

/* Shared chrome for every demo: honest label, back link, consistent rails. */
export default function DemoShell({ title, tag, children }: { title: string; tag: string; children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-bg">
      <header className="sticky top-0 z-40 border-b border-line bg-bg/90 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-6xl flex-wrap items-center gap-3 px-6">
          <a href="/" className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-soft transition hover:text-ink">
            <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" aria-hidden><path d="M19 12H5M11 6l-6 6 6 6" /></svg>
            Portfolio
          </a>
          <span className="hidden h-4 w-px bg-line sm:block" />
          <h1 className="font-serif text-[16px] italic text-ink">{title}</h1>
          <span className="hidden rounded-full bg-tint px-3 py-0.5 font-mono text-[9.5px] uppercase tracking-wider text-soft md:block">{tag}</span>
          <span className="ml-auto hidden rounded-full border border-gold/40 px-3 py-0.5 font-mono text-[9.5px] uppercase tracking-wider text-gold lg:block">
            Interactive portfolio demo · fictional data · no real client systems connected
          </span>
          <ThemeToggle />
        </div>
        <p className="border-t border-line bg-tint/60 px-6 py-1 text-center font-mono text-[9px] uppercase tracking-[0.15em] text-soft lg:hidden">
          Interactive portfolio demo · fictional data · no real client systems connected
        </p>
      </header>
      <main className="mx-auto max-w-6xl px-6 py-8">{children}</main>
      <footer className="mx-auto max-w-6xl px-6 pb-10 text-center">
        <p className="font-mono text-[10px] uppercase tracking-[0.15em] text-soft">
          Everything here runs locally in your browser on synthetic data for the fictional
          Harborline Group — built by Ronric Manguiat as a working demonstration.
        </p>
      </footer>
    </div>
  );
}

/* shared demo primitives */
export function Panel({ title, right, children, className = "" }: { title: string; right?: React.ReactNode; children: React.ReactNode; className?: string }) {
  return (
    <div className={`flex min-w-0 flex-col rounded-2xl border border-line bg-surface p-5 ${className}`}>
      <div className="mb-4 flex items-center justify-between gap-2">
        <h2 className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-soft">{title}</h2>
        {right}
      </div>
      {children}
    </div>
  );
}

export function Badge({ tone, children }: { tone: "ok" | "warn" | "info" | "muted"; children: React.ReactNode }) {
  const cls = {
    ok: "bg-brand/15 text-brand",
    warn: "bg-gold/15 text-gold",
    info: "bg-tint text-soft",
    muted: "border border-line text-soft",
  }[tone];
  return <span className={`whitespace-nowrap rounded-full px-2.5 py-0.5 font-mono text-[10px] ${cls}`}>{children}</span>;
}

export function Empty({ children }: { children: React.ReactNode }) {
  return <div className="rounded-xl border border-dashed border-line px-4 py-6 text-center text-[13px] leading-relaxed text-soft">{children}</div>;
}
