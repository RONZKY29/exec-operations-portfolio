"use client";

import { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { ThemeToggle } from "./ui";

const LINKS = [
  ["#expertise", "Expertise"],
  ["#industries", "Experience"],
  ["#work", "Projects"],
  ["#approach", "Approach"],
  ["#services", "Services"],
  ["#about", "About"],
] as const;

export default function Nav() {
  const [active, setActive] = useState("");
  const [menu, setMenu] = useState(false);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 28, mass: 0.4 });
  useEffect(() => {
    const obs = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-40% 0px -55% 0px" }
    );
    ["expertise", "industries", "work", "approach", "services", "about", "contact"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  return (
    <motion.nav
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="fixed inset-x-0 top-0 z-50 border-b border-line/70 bg-bg/85 backdrop-blur-md"
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-1 px-6">
        <a href="#top" className="mr-3 flex items-baseline gap-2">
          <span className="font-serif text-xl italic text-brand">R.</span>
          <span className="hidden font-mono text-[10px] uppercase tracking-[0.25em] text-soft md:block">Executive Operations</span>
        </a>
        <div className="ml-auto hidden items-center lg:flex">
          {LINKS.map(([href, label]) => (
            <a
              key={href}
              href={href}
              aria-current={active === href.slice(1) ? "true" : undefined}
              className={`relative rounded-full px-3 py-1.5 text-[13px] transition hover:text-ink ${active === href.slice(1) ? "font-semibold text-brand" : "text-soft"}`}
            >
              {active === href.slice(1) && (
                <motion.span layoutId="exec-nav" aria-hidden className="absolute inset-0 rounded-full bg-tint" transition={{ type: "spring", stiffness: 420, damping: 34 }} />
              )}
              <span className="relative z-10">{label}</span>
            </a>
          ))}
        </div>
        <button
          onClick={() => setMenu(!menu)}
          aria-expanded={menu}
          aria-controls="exec-menu"
          aria-label={menu ? "Close menu" : "Open menu"}
          className="ml-auto flex h-9 w-9 items-center justify-center rounded-full text-soft hover:text-ink lg:ml-2 lg:hidden"
        >
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" aria-hidden>
            {menu ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
        <span className="mx-2 hidden h-4 w-px bg-line lg:block" />
        <ThemeToggle />
        <a href="#contact" className="ml-2 hidden min-h-[36px] items-center rounded-full bg-brand px-5 text-[13px] font-semibold text-bg transition hover:opacity-90 sm:inline-flex">
          Let&apos;s work together
        </a>
      </div>
      <motion.span
        aria-hidden
        className="absolute inset-x-0 top-[62px] block h-[2px] origin-left bg-gradient-to-r from-gold/60 via-gold to-gold/60"
        style={{ scaleX: progress }}
      />
      {menu && (
        <div id="exec-menu" className="border-t border-line bg-bg px-6 py-3 lg:hidden">
          {[...LINKS, ["#contact", "Contact"] as const].map(([href, label]) => (
            <a key={href} href={href} onClick={() => setMenu(false)} className="block rounded-lg px-2 py-2.5 text-[14px] text-soft hover:text-ink">
              {label}
            </a>
          ))}
        </div>
      )}
    </motion.nav>
  );
}
