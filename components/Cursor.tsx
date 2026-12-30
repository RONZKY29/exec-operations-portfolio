"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

/* Brand cursor: a small forest dot with a lagging ring that swells over
   interactive elements. Mouse-only; reduced motion keeps the native cursor. */

const INTERACTIVE = "a, button, [role='button'], input, textarea, select, label, summary";

export default function Cursor() {
  const [on, setOn] = useState(false);
  const [hover, setHover] = useState(false);
  const [down, setDown] = useState(false);
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const rx = useSpring(x, { stiffness: 260, damping: 24, mass: 0.6 });
  const ry = useSpring(y, { stiffness: 260, damping: 24, mass: 0.6 });

  useEffect(() => {
    const fine = matchMedia("(pointer: fine)").matches;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduce) return;
    setOn(true);
    let seen = false;
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      if (!seen) {
        // keep the native cursor until ours has a real position, then swap
        // in place so the page is never cursor-less
        seen = true;
        x.jump(e.clientX);
        y.jump(e.clientY);
        rx.jump(e.clientX);
        ry.jump(e.clientY);
        document.documentElement.classList.add("exec-has-cursor");
      } else {
        x.set(e.clientX);
        y.set(e.clientY);
      }
      const t = e.target as Element | null;
      setHover(!!t?.closest?.(INTERACTIVE));
    };
    const up = () => setDown(false);
    const dn = () => setDown(true);
    const leave = () => {
      x.set(-100);
      y.set(-100);
    };
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerdown", dn, { passive: true });
    window.addEventListener("pointerup", up, { passive: true });
    document.documentElement.addEventListener("pointerleave", leave);
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerdown", dn);
      window.removeEventListener("pointerup", up);
      document.documentElement.removeEventListener("pointerleave", leave);
      document.documentElement.classList.remove("exec-has-cursor");
    };
  }, [x, y, rx, ry]);

  if (!on) return null;
  return (
    <>
      <motion.span
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[240] h-[5px] w-[5px] rounded-full bg-brand"
        style={{ x, y, translateX: "-50%", translateY: "-50%" }}
      />
      <motion.span
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[240] h-7 w-7 rounded-full border border-brand/40"
        style={{ x: rx, y: ry, translateX: "-50%", translateY: "-50%" }}
        animate={{ scale: down ? 0.75 : hover ? 1.7 : 1, opacity: hover ? 0.9 : 0.55 }}
        transition={{ duration: 0.2 }}
      />
    </>
  );
}
