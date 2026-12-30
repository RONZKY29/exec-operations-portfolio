"use client";

import { useEffect } from "react";
import { MotionConfig } from "framer-motion";
import Lenis from "lenis";
import Loader from "./Loader";
import Cursor from "./Cursor";

/* App shell: honors the user's reduced-motion setting app-wide, drives Lenis
   smooth scrolling (skipped for reduced motion), and mounts the loader +
   brand cursor. */

export default function Providers({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // anchors: true — lenis already honors each section's scroll-margin-top.
    // allowNestedScroll — wheel must keep working inside nested scrollables
    // (the contact textarea, the demo audit trail).
    const lenis = new Lenis({ lerp: 0.11, anchors: true, allowNestedScroll: true });

    // The loader's CSS overflow lock cannot stop Lenis (it scrolls the page
    // programmatically), so hold Lenis itself until the curtain lifts.
    const onReady = () => lenis.start();
    if (!document.documentElement.classList.contains("exec-ready")) {
      lenis.stop();
      window.addEventListener("exec:ready", onReady, { once: true });
    }

    // Suppress the native hash jump on in-page anchor clicks so it never
    // races lenis's smooth scroll (lenis's own anchor handler ignores
    // defaultPrevented and still performs the scroll).
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.("a[href^='#']");
      const hash = a?.getAttribute("href");
      const el = hash && hash.length > 1 ? document.getElementById(hash.slice(1)) : null;
      if (!el) return;
      e.preventDefault();
      history.replaceState(null, "", hash);
      // preserve the skip-link / keyboard contract the native jump provided
      if (!el.hasAttribute("tabindex")) el.setAttribute("tabindex", "-1");
      el.focus({ preventScroll: true });
    };
    window.addEventListener("click", onClick);

    let raf = 0;
    const loop = (time: number) => {
      lenis.raf(time);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("exec:ready", onReady);
      window.removeEventListener("click", onClick);
      lenis.destroy();
    };
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <Loader />
      {children}
      <Cursor />
    </MotionConfig>
  );
}
