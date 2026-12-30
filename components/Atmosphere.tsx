"use client";

import { useEffect, useRef } from "react";

/* Warm atmosphere canvas: two slow-drifting glows (champagne + forest) and
   floating dust motes that twinkle, with gentle pointer parallax. Owns no
   layout — the PARENT section must be `relative isolate overflow-hidden`,
   this canvas sits in an `absolute inset-0 z-0` wrapper, content at z-10.
   Pauses off-screen and when the tab hides; reduced motion gets one static
   frame redrawn on theme change and resize. */

const hash = (n: number) => {
  const s = Math.sin(n * 127.1) * 43758.5453;
  return s - Math.floor(s);
};

type Mote = { x: number; y: number; z: number; a: number; sp: number; tw: number; ts: number; halo: boolean };

export default function Atmosphere({ variant = "hero" }: { variant?: "hero" | "contact" }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const host = canvas?.parentElement;
    if (!canvas || !host) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = matchMedia("(pointer: fine)").matches;
    const isDark = () => document.documentElement.classList.contains("dark");

    let w = 0,
      h = 0,
      dpr = 1,
      t = hash(variant === "hero" ? 7 : 11) * 100,
      raf = 0,
      visible = true,
      pageShown = !document.hidden,
      px = 0,
      py = 0;
    let motes: Mote[] = [];

    const build = () => {
      const r = host.getBoundingClientRect();
      w = Math.max(1, Math.round(r.width));
      h = Math.max(1, Math.round(r.height));
      dpr = Math.min(2, window.devicePixelRatio || 1);
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      const density = variant === "contact" ? 10500 : 15500;
      const n = Math.min(220, Math.round((w * h) / density));
      motes = Array.from({ length: n }, (_, i) => ({
        x: hash(i + 1) * w,
        y: hash(i + 101) * h,
        z: 0.35 + hash(i + 201) * 0.65,
        a: hash(i + 301) * Math.PI * 2,
        sp: 0.04 + hash(i + 401) * 0.12,
        tw: hash(i + 501) * Math.PI * 2,
        ts: 0.4 + hash(i + 601) * 1.1,
        halo: hash(i + 701) > (variant === "contact" ? 0.84 : 0.9),
      }));
    };

    // dt in seconds; 0 draws a static frame without advancing time
    const frame = (dt: number) => {
      if (dt > 0) t += dt;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      const d = isDark();

      // champagne glow
      const g1x = w * (variant === "hero" ? 0.74 : 0.5) + Math.sin(t * 0.07) * w * 0.045;
      const g1y = h * (variant === "hero" ? 0.3 : 0.58) + Math.cos(t * 0.06) * h * 0.05;
      const g1r = Math.max(w, h) * (variant === "hero" ? 0.55 : 0.52);
      const g1 = ctx.createRadialGradient(g1x, g1y, 0, g1x, g1y, g1r);
      g1.addColorStop(0, d ? "rgba(207,183,143,0.11)" : "rgba(150,122,78,0.10)");
      g1.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = g1;
      ctx.fillRect(0, 0, w, h);

      // forest glow
      const g2x = w * 0.16 + Math.cos(t * 0.05) * w * 0.04;
      const g2y = h * (variant === "hero" ? 0.88 : 0.16) + Math.sin(t * 0.045) * h * 0.04;
      const g2 = ctx.createRadialGradient(g2x, g2y, 0, g2x, g2y, g1r * 0.9);
      g2.addColorStop(0, d ? "rgba(159,197,175,0.10)" : "rgba(41,75,64,0.075)");
      g2.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = g2;
      ctx.fillRect(0, 0, w, h);

      const k = dt * 60; // mote speeds are calibrated per 60fps frame
      for (const m of motes) {
        if (dt > 0) {
          m.x += Math.cos(m.a) * m.sp * m.z * k;
          m.y += (Math.sin(m.a) * m.sp * m.z * 0.6 - 0.025 * m.z) * k;
          if (m.x < -8) m.x = w + 8;
          if (m.x > w + 8) m.x = -8;
          if (m.y < -8) m.y = h + 8;
          if (m.y > h + 8) m.y = -8;
        }
        const tws = reduce ? 0.8 : 0.55 + 0.45 * Math.sin(t * m.ts + m.tw);
        const ox = fine ? px * m.z * 10 : 0;
        const oy = fine ? py * m.z * 6 : 0;
        const r = m.z * (m.halo ? 1.9 : 1.2);
        const alpha = tws * m.z * (d ? 0.8 : 0.5);
        ctx.beginPath();
        ctx.fillStyle = d ? `rgba(216,195,158,${alpha})` : `rgba(124,100,63,${alpha})`;
        ctx.arc(m.x + ox, m.y + oy, r, 0, Math.PI * 2);
        ctx.fill();
        if (m.halo) {
          const hr = r * 7;
          const hg = ctx.createRadialGradient(m.x + ox, m.y + oy, 0, m.x + ox, m.y + oy, hr);
          hg.addColorStop(0, d ? `rgba(216,195,158,${alpha * 0.32})` : `rgba(150,122,78,${alpha * 0.28})`);
          hg.addColorStop(1, "rgba(0,0,0,0)");
          ctx.fillStyle = hg;
          ctx.beginPath();
          ctx.arc(m.x + ox, m.y + oy, hr, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    };

    const running = () => visible && pageShown && !reduce;
    let last = 0;
    const loop = (now: number) => {
      if (!running()) return;
      const dt = last ? Math.min((now - last) / 1000, 0.05) : 1 / 60;
      last = now;
      frame(dt);
      raf = requestAnimationFrame(loop);
    };
    const start = () => {
      cancelAnimationFrame(raf);
      last = 0;
      if (running()) raf = requestAnimationFrame(loop);
      else frame(0);
    };

    build();
    frame(0);
    start();

    const io = new IntersectionObserver(
      (es) => {
        visible = es.some((e) => e.isIntersecting);
        start();
      },
      { rootMargin: "80px" }
    );
    io.observe(host);

    const onVis = () => {
      pageShown = !document.hidden;
      start();
    };
    document.addEventListener("visibilitychange", onVis);

    const ro = new ResizeObserver(() => {
      build();
      frame(0);
    });
    ro.observe(host);

    const mo = new MutationObserver(() => frame(0));
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });

    const onPointer = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || reduce) return;
      // only store; the rAF loop applies parallax whenever the canvas is
      // visible — repainting here would rasterize an off-screen canvas
      px = (e.clientX / window.innerWidth - 0.5) * 2;
      py = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    if (fine && !reduce) window.addEventListener("pointermove", onPointer, { passive: true });

    // reduced motion: one late redraw once fonts/layout settle
    const late = reduce ? setTimeout(() => frame(0), 1200) : 0;

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      mo.disconnect();
      document.removeEventListener("visibilitychange", onVis);
      if (fine && !reduce) window.removeEventListener("pointermove", onPointer);
      if (late) clearTimeout(late);
    };
  }, [variant]);

  return <canvas ref={ref} aria-hidden className="h-full w-full" />;
}
