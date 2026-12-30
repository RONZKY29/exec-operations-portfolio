"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { EASE } from "./ui";
import { markReady } from "./fx";

/* Elegant stationery curtain: wordmark rises, a gold hairline draws, the
   curtain lifts. Once per session; skipped entirely for reduced motion.
   The loader fully unmounts when done — nothing stays armed behind it. */

export default function Loader() {
  const [show, setShow] = useState(false);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem("exec_loaded") === "1";
    } catch {}
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (seen || reduce) {
      markReady();
      return;
    }
    setShow(true);
    document.documentElement.classList.add("exec-locked");
    const finish = () => {
      try {
        sessionStorage.setItem("exec_loaded", "1");
      } catch {}
      document.documentElement.classList.remove("exec-locked");
      markReady();
    };
    const t1 = setTimeout(() => {
      setLeaving(true);
      finish(); // hero choreography starts as the curtain lifts
    }, 1950);
    const t2 = setTimeout(() => setShow(false), 2750);
    return () => {
      // unlock only — readiness is finish()'s job (a StrictMode cleanup firing
      // markReady here would start the hero behind the opaque curtain)
      clearTimeout(t1);
      clearTimeout(t2);
      document.documentElement.classList.remove("exec-locked");
    };
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="exec-loader"
          aria-hidden
          className="fixed inset-0 z-[200] flex items-center justify-center bg-bg"
          animate={leaving ? { y: "-100%" } : { y: "0%" }}
          exit={{ y: "-100%" }}
          transition={{ duration: 0.75, ease: EASE }}
        >
          <div className="px-6 text-center">
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.15 }}
              className="mb-4 font-mono text-[10px] uppercase tracking-[0.42em] text-gold"
            >
              Executive operations
            </motion.p>
            <span className="block overflow-hidden pb-[0.14em]">
              <motion.span
                initial={{ y: "112%" }}
                animate={{ y: "0%" }}
                transition={{ duration: 0.8, delay: 0.25, ease: EASE }}
                className="block font-serif text-4xl italic text-ink md:text-5xl"
              >
                Ronric Manguiat
              </motion.span>
            </span>
            <motion.span
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1.1, delay: 0.5, ease: EASE }}
              className="mx-auto mt-5 block h-px w-44 origin-left bg-gradient-to-r from-gold/0 via-gold to-gold/0"
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
