"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";

/* ---------- shared primitives: one component family, one set of slots ---------- */

export function Reveal({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      className={`reveal-wrap ${className}`}
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.55, delay, ease: [0.22, 0.61, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function Kicker({ children, n }: { children: React.ReactNode; n?: string }) {
  return (
    <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.28em] text-gold">
      {n && <span aria-hidden className="mr-2.5 text-soft">{n}</span>}
      {children}
    </p>
  );
}

export function H2({ children }: { children: React.ReactNode }) {
  return <h2 className="mb-4 text-3xl font-medium text-ink md:text-[40px] md:leading-[1.15]">{children}</h2>;
}

export function Em({ children }: { children: React.ReactNode }) {
  return <em className="italic text-brand">{children}</em>;
}

export function Card({ children, className = "", flush = false }: { children: React.ReactNode; className?: string; flush?: boolean }) {
  return (
    <div className={`relative flex h-full w-full min-w-0 flex-col overflow-hidden rounded-2xl border border-line bg-surface ${flush ? "" : "p-6"} transition duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-brand/5 ${className}`}>
      {children}
    </div>
  );
}

export function Btn({
  children,
  href,
  onClick,
  primary = false,
  className = "",
}: {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  primary?: boolean;
  className?: string;
}) {
  const cls = `inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border px-6 py-2.5 text-[14px] font-semibold transition ${
    primary ? "border-transparent bg-brand text-bg hover:opacity-90" : "border-line text-ink hover:border-soft"
  } ${className}`;
  if (href) return <a href={href} className={cls}>{children}</a>;
  return <button onClick={onClick} className={cls}>{children}</button>;
}

export function ThemeToggle() {
  const [dark, setDark] = useState(false);
  useEffect(() => setDark(document.documentElement.classList.contains("dark")), []);
  return (
    <button
      onClick={() => {
        const next = !dark;
        setDark(next);
        document.documentElement.classList.toggle("dark", next);
        try { localStorage.setItem("exec-theme", next ? "dark" : "light"); } catch {}
      }}
      aria-label="Toggle light/dark mode"
      className="flex min-h-[36px] items-center gap-1.5 rounded-full border border-line px-3.5 font-mono text-[11px] uppercase tracking-wider text-soft transition hover:text-ink"
    >
      <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" aria-hidden>
        {dark ? (
          <path d="M21 12.8A8.5 8.5 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
        ) : (
          <>
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M19.1 4.9l-1.4 1.4M6.3 17.7l-1.4 1.4" />
          </>
        )}
      </svg>
      {dark ? "dark" : "light"}
    </button>
  );
}

export const EASE: [number, number, number, number] = [0.22, 0.61, 0.36, 1];

export function useReduce() {
  return useReducedMotion();
}
