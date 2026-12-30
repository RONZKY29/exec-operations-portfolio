"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useInView, useReducedMotion } from "framer-motion";
import { EASE } from "./ui";

/* ---------- loader readiness: entrance choreography waits for the curtain ---------- */

export function markReady() {
  // ready implies unlocked — the inline head script may have locked scrolling
  // before hydration (see layout.tsx)
  document.documentElement.classList.remove("exec-locked");
  if (document.documentElement.classList.contains("exec-ready")) return;
  document.documentElement.classList.add("exec-ready");
  window.dispatchEvent(new Event("exec:ready"));
}

export function useLoaderReady() {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    if (document.documentElement.classList.contains("exec-ready")) {
      setReady(true);
      return;
    }
    const on = () => setReady(true);
    window.addEventListener("exec:ready", on);
    // safety: never leave the hero invisible or the page locked, whatever
    // happens to the loader (markReady also lifts the head-script lock)
    const t = setTimeout(() => {
      markReady();
      on();
    }, 4000);
    return () => {
      window.removeEventListener("exec:ready", on);
      clearTimeout(t);
    };
  }, []);
  return ready;
}

/* ---------- masked line reveal (variants ride on a VISIBLE parent — a clipped
     child can never observe itself, so the parent drives the choreography) ---------- */

export const lineVar = (delay: number) => ({
  hidden: { y: "112%" },
  show: { y: "0%", transition: { duration: 0.7, delay, ease: EASE } },
});

export function MaskedLine({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  return (
    <span className="block overflow-hidden pb-[0.12em] -mb-[0.06em]">
      <motion.span className="block [text-wrap:balance]" variants={lineVar(delay)}>
        {children}
      </motion.span>
    </span>
  );
}

/* ---------- magnetic hover (desktop only; springs settle back on leave) ---------- */

export function Magnetic({
  children,
  strength = 0.18,
  className = "",
}: {
  children: React.ReactNode;
  strength?: number;
  className?: string;
}) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 190, damping: 17, mass: 0.3 });
  const sy = useSpring(y, { stiffness: 190, damping: 17, mass: 0.3 });
  const reduce = useReducedMotion();
  return (
    <motion.span
      className={`inline-block ${className}`}
      style={{ x: sx, y: sy }}
      onPointerMove={(e) => {
        if (reduce || e.pointerType !== "mouse") return;
        const r = e.currentTarget.getBoundingClientRect();
        x.set((e.clientX - (r.left + r.width / 2)) * strength);
        y.set((e.clientY - (r.top + r.height / 2)) * strength);
      }}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      {children}
    </motion.span>
  );
}

/* ---------- counter that counts up when it enters view ---------- */

export function Counter({
  to,
  pad = 2,
  suffix = "",
  duration = 1300,
  start = true,
}: {
  to: number;
  pad?: number;
  suffix?: string;
  duration?: number;
  start?: boolean;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const reduce = useReducedMotion();
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!inView || !start) return;
    if (reduce) {
      setV(to);
      return;
    }
    let raf = 0;
    const t0 = performance.now();
    const step = (now: number) => {
      const p = Math.min(1, (now - t0) / duration);
      setV(Math.round(to * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [inView, start, to, duration, reduce]);
  return (
    <span ref={ref}>
      {String(v).padStart(pad, "0")}
      {suffix}
    </span>
  );
}
