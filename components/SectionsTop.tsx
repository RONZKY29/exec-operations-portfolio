"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform, useScroll, useReducedMotion } from "framer-motion";
import { Reveal, Kicker, H2, Em, Card, Btn, EASE } from "./ui";
import { MaskedLine, Counter, Magnetic, useLoaderReady } from "./fx";
import Atmosphere from "./Atmosphere";

/* ================= HERO ================= */

const LINES: { pre: string; em: string }[] = [
  { pre: "Supporting ", em: "leaders." },
  { pre: "Streamlining ", em: "operations." },
  { pre: "Transforming ", em: "businesses." },
];

const rise = (d: number) => ({
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.65, delay: d, ease: EASE } },
});

const STATS: [number, string, string][] = [
  [7, "", "organizations"],
  [6, "", "industries"],
  [5, "+", "years, since 2021"],
];

function Portrait() {
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const rX = useSpring(useTransform(my, [0, 1], [4.5, -4.5]), { stiffness: 150, damping: 18 });
  const rY = useSpring(useTransform(mx, [0, 1], [-6.5, 6.5]), { stiffness: 150, damping: 18 });
  const shineX = useTransform(mx, [0, 1], ["20%", "80%"]);

  return (
    <div style={{ perspective: 1000 }}>
      <motion.div
        style={{ rotateX: rX, rotateY: rY, transformStyle: "preserve-3d" }}
        onPointerMove={(e) => {
          if (e.pointerType !== "mouse" || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
          const r = e.currentTarget.getBoundingClientRect();
          mx.set((e.clientX - r.left) / r.width);
          my.set((e.clientY - r.top) / r.height);
        }}
        onPointerLeave={() => {
          mx.set(0.5);
          my.set(0.5);
        }}
        className="relative overflow-hidden rounded-2xl border border-line bg-surface shadow-xl shadow-brand/10"
      >
        <div className="flex items-center justify-between px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.2em] text-soft">
          <span>Ronric Manguiat</span>
          <span>PH · GMT+8</span>
        </div>
        <div className="relative">
          <Image
            src="/ron.jpg"
            alt="Ronric Manguiat"
            width={576}
            height={768}
            priority
            className="h-auto w-full [filter:sepia(0.16)_saturate(0.82)_contrast(1.02)]"
          />
          <div aria-hidden className="absolute inset-0 bg-gradient-to-br from-gold/40 via-transparent to-brand/40 mix-blend-soft-light" />
          <div aria-hidden className="absolute inset-0 bg-brand/[0.07] mix-blend-multiply dark:bg-brand/[0.05]" />
          <motion.div
            aria-hidden
            className="absolute inset-0"
            style={{
              background: useTransform(
                shineX,
                (v) => `linear-gradient(105deg, transparent 38%, rgb(var(--surface) / 0.14) ${v}, transparent 62%)`
              ),
            }}
          />
        </div>
        <div className="flex items-center justify-between px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.2em] text-soft">
          <span>Available for engagements</span>
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand opacity-60" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-brand" />
          </span>
        </div>
      </motion.div>
    </div>
  );
}

export function Hero() {
  const ready = useLoaderReady();
  const reduce = useReducedMotion();
  const sec = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: sec, offset: ["start start", "end start"] });
  // style-bound motion values bypass MotionConfig, so gate parallax here
  const photoY = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [0, 56]);
  const textY = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [0, 26]);

  return (
    <section ref={sec} id="top" className="relative isolate overflow-hidden">
      <div aria-hidden className="absolute inset-0 z-0">
        <Atmosphere variant="hero" />
      </div>
      <div className="relative z-10 mx-auto grid max-w-6xl items-center gap-12 px-6 pb-20 pt-32 md:grid-cols-5 md:pt-36">
        <motion.div style={{ y: textY }} className="md:col-span-3">
          <motion.div initial="hidden" animate={ready ? "show" : "hidden"}>
            <motion.p
              variants={rise(0.02)}
              className="mb-5 font-mono text-[11px] uppercase tracking-[0.28em] text-gold"
            >
              Ronric Manguiat — Executive Operations &amp; Business Transformation Specialist
            </motion.p>
            <h1 className="mb-6 text-[34px] font-medium leading-[1.14] text-ink sm:text-[44px] md:text-[54px]">
              {LINES.map((l, i) => (
                <MaskedLine key={l.em} delay={0.12 + i * 0.13}>
                  {l.pre}
                  <Em>{l.em}</Em>
                </MaskedLine>
              ))}
            </h1>
            <motion.p variants={rise(0.52)} className="mb-8 max-w-lg text-[16px] leading-relaxed text-soft">
              I bridge executive support, operational management, and technology to help
              ambitious businesses operate smarter, grow efficiently, and scale with confidence.
            </motion.p>
            <motion.div variants={rise(0.64)} className="mb-8 flex flex-wrap gap-3">
              <Magnetic>
                <Btn href="#contact" primary>Let&apos;s work together</Btn>
              </Magnetic>
              <Magnetic>
                <Btn href="#work">Explore my work →</Btn>
              </Magnetic>
            </motion.div>
            <motion.div variants={rise(0.76)} className="flex max-w-lg items-stretch gap-7 border-t border-line pt-5">
              {STATS.map(([to, suffix, label]) => (
                <div key={label}>
                  <p className="font-serif text-[26px] leading-none text-ink md:text-[30px]">
                    <Counter to={to} suffix={suffix} start={ready} />
                  </p>
                  <p className="mt-1.5 font-mono text-[9.5px] uppercase tracking-[0.14em] text-soft">{label}</p>
                </div>
              ))}
              <p className="ml-auto hidden max-w-[150px] self-center text-right font-mono text-[9.5px] uppercase leading-relaxed tracking-[0.12em] text-soft sm:block">
                Executive support · operations · automation
              </p>
            </motion.div>
          </motion.div>
        </motion.div>
        <motion.div style={{ y: photoY }} className="relative mx-auto w-64 md:col-span-2 md:w-full md:max-w-sm">
          <motion.div
            initial={{ opacity: 0, y: 26, scale: 0.97 }}
            animate={ready ? { opacity: 1, y: 0, scale: 1 } : undefined}
            transition={{ duration: 0.85, delay: 0.4, ease: EASE }}
          >
            <Portrait />
          </motion.div>
          <div aria-hidden className="absolute -inset-x-6 -bottom-4 -z-10 h-24 rounded-[50%] bg-brand/10 blur-2xl" />
        </motion.div>
      </div>
    </section>
  );
}

/* ================= VALUE PILLARS ================= */

const PILLARS = [
  {
    icon: "M12 3v3M12 18v3M3 12h3M18 12h3M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z",
    t: "Executive clarity",
    b: "Commitments, information, decisions and priorities — organized so leaders can focus on what actually matters this week, not on keeping track of it.",
    f: "Calendars · briefs · follow-through",
  },
  {
    icon: "M4 6h16M4 12h16M4 18h10",
    t: "Operational ownership",
    b: "Projects, people, clients and recurring processes coordinated with real accountability — the work keeps moving whether or not anyone is chasing it.",
    f: "Projects · clients · continuity",
  },
  {
    icon: "M8 3v4M16 3v4M4 11h16M6 7h12a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2z",
    t: "Technology-enabled efficiency",
    b: "Bottlenecks identified, then practical automation, dashboards, integrations and AI applied where they make a meaningful difference — never for their own sake.",
    f: "Automation · dashboards · AI, applied",
  },
];

export function Pillars() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-20">
      <Reveal>
        <Kicker n="01">Beyond executive support</Kicker>
        <H2>More than support. A stronger <Em>operating system</Em> for your business.</H2>
      </Reveal>
      <div className="mt-10 grid items-stretch gap-6 md:grid-cols-3">
        {PILLARS.map((p, i) => (
          <Reveal key={p.t} delay={i * 0.08} className="flex min-w-0">
            <Card className="group">
              <span aria-hidden className="absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-gradient-to-r from-gold/70 to-brand/50 transition-transform duration-500 ease-out group-hover:scale-x-100" />
              <span className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-tint text-brand transition-colors duration-300 group-hover:bg-brand group-hover:text-bg">
                <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                  <path d={p.icon} />
                </svg>
              </span>
              <h3 className="mb-2 font-serif text-xl text-ink">{p.t}</h3>
              <p className="flex-1 text-[14px] leading-relaxed text-soft">{p.b}</p>
              <p className="mt-5 border-t border-line pt-3 font-mono text-[10.5px] uppercase tracking-[0.18em] text-gold">{p.f}</p>
            </Card>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ================= EXPERTISE ================= */

const SKILLS = [
  ["Executive Support", "Calendar coordination, inbox triage, meeting briefs, follow-ups, executive communications and action tracking.", "The leader's week runs itself."],
  ["Business Operations", "Daily workflows, SOPs, continuity, priorities, process documentation and accountability.", "Processes that survive busy weeks."],
  ["Client Management", "Onboarding, requirements tracking, CRM, follow-ups and service coordination.", "No client ever feels forgotten."],
  ["Team Coordination", "Recruitment support, onboarding, task delegation, workload visibility and status reporting.", "Everyone knows what's theirs."],
  ["Project Management", "Planning, milestones, deadlines, dependencies, stakeholder communication and progress tracking.", "Deadlines met without drama."],
  ["Business Development", "Prospect research, outreach preparation, partnerships, lead management and referral pipelines.", "A pipeline that stays warm."],
  ["Technology Transformation", "Workflow analysis, digital tools, process automation, AI adoption and system integration.", "Manual work, designed away."],
  ["Executive Intelligence", "Management dashboards, automated reports, meeting summaries and decision support.", "Decisions made with the numbers in hand."],
] as const;

/* the daily stack — CRM and executive tooling first; from the real resume */
const STACK: [string, string[]][] = [
  ["CRM & client operations", ["HubSpot", "GoHighLevel"]],
  ["Executive & scheduling", ["Gmail", "Google Calendar", "Slack"]],
  ["Projects & documentation", ["ClickUp", "Asana", "Notion", "Google Docs"]],
  ["Reporting & data", ["Google Sheets", "Excel"]],
  ["Automation & AI", ["Zapier", "Make", "n8n", "Apps Script", "Claude", "ChatGPT"]],
];

export function Expertise() {
  const [open, setOpen] = useState(0);
  return (
    <section id="expertise" className="mx-auto max-w-6xl px-6 py-20">
      <Reveal>
        <Kicker n="02">Expertise</Kicker>
        <H2>Eight capabilities. <Em>One operator.</Em></H2>
        <p className="mb-10 max-w-2xl text-[15px] leading-relaxed text-soft">
          Day-to-day I work with Google Workspace, CRMs, Slack, project trackers,
          spreadsheets and reporting workflows — plus the automation and AI tools
          to connect them. Pick a capability to see what it covers.
        </p>
      </Reveal>
      <div className="grid gap-3 md:grid-cols-2">
        {SKILLS.map(([t, body, outcome], i) => (
          <Reveal key={t} delay={(i % 2) * 0.06}>
            {/* panel lives OUTSIDE the button: its text stays selectable and
                the button's accessible name stays the title alone */}
            <div className={`rounded-2xl border bg-surface transition ${open === i ? "border-brand" : "border-line hover:border-soft"}`}>
              <button
                onClick={() => setOpen(open === i ? -1 : i)}
                aria-expanded={open === i}
                aria-controls={`cap-${i}`}
                className="flex w-full items-center gap-3 p-5 text-left"
              >
                <span className="w-7 font-serif text-[15px] italic text-gold">{String(i + 1).padStart(2, "0")}</span>
                <span className="font-serif text-[17px] text-ink">{t}</span>
                <span aria-hidden className={`ml-auto text-soft transition-transform duration-200 ${open === i ? "rotate-45" : ""}`}>
                  <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round"><path d="M12 5v14M5 12h14" /></svg>
                </span>
              </button>
              <AnimatePresence initial={false}>
                {open === i && (
                  <motion.div
                    id={`cap-${i}`}
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: EASE }}
                    className="overflow-hidden"
                  >
                    <p className="px-5 pb-1 pl-[60px] text-[13.5px] leading-relaxed text-soft">{body}</p>
                    <p className="px-5 pb-5 pl-[60px] pt-2 font-mono text-[10.5px] uppercase tracking-[0.15em] text-brand">→ {outcome}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </Reveal>
        ))}
      </div>

      {/* the daily stack */}
      <Reveal className="mt-12">
        <p className="mb-5 font-mono text-[11px] uppercase tracking-[0.28em] text-gold">The daily stack</p>
        <div className="rounded-2xl border border-line bg-surface px-6 md:px-8">
          {STACK.map(([group, tools]) => (
            <div
              key={group}
              className="grid gap-x-6 gap-y-2.5 border-b border-line py-4 last:border-b-0 sm:grid-cols-[220px_1fr] sm:items-center"
            >
              <p className="font-mono text-[10.5px] uppercase leading-relaxed tracking-[0.15em] text-soft">{group}</p>
              <div className="flex flex-wrap gap-2">
                {tools.map((t) => (
                  <span
                    key={t}
                    className="rounded-full border border-line px-3.5 py-1 text-[12.5px] text-soft transition hover:border-soft hover:text-ink"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
        <p className="mt-4 max-w-2xl text-[13px] italic leading-relaxed text-soft">
          Tool-agnostic by design — I work in your stack; these are the ones already worn in.
        </p>
      </Reveal>
    </section>
  );
}

/* ================= INDUSTRIES ================= */

const INDUSTRIES = [
  {
    t: "Healthcare & Consulting",
    need: "A care-and-consulting leadership team buried in coordination work.",
    did: "Executive coordination, client application support, registration tracking, referral outreach and operational documentation.",
    sys: "Self-updating trackers and templated workflows that cut routine administrative time — systems the team runs without me.",
    verified: true,
  },
  {
    t: "E-commerce & Agencies",
    need: "A multi-brand growth agency needing one truth across marketplaces.",
    did: "Data and reporting workflows, multi-brand operational coordination, analytics, automation and performance visibility.",
    sys: "Daily pipelines across five sales channels, delivered as dashboards, spreadsheets and automated weekly reports.",
    verified: true,
  },
  {
    t: "Financial & Trading Operations",
    need: "An investment firm needing reliable operational monitoring and records.",
    did: "Operational monitoring, documentation, process controls, technical support and structured follow-up. No advisory role — operations only.",
    sys: "Wallet and transaction monitoring with automated cross-chain reporting, documented for continuity.",
    verified: true,
  },
  {
    t: "Customer Experience & Sales Operations",
    need: "High-volume sales and service teams that live or die by follow-up.",
    did: "Pipeline ownership end to end — prospecting support, follow-up sequences, order processing and needs-based service.",
    sys: "Structured follow-up rhythms and service workflows; the lesson that shaped everything since: some work deserves a human, the rest deserves a system.",
    verified: true,
  },
];

export function Industries() {
  return (
    <section id="industries" className="border-y border-line bg-tint/50 py-20">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <Kicker n="03">Experience across industries</Kicker>
          <H2>Adaptable across businesses. <Em>Consistent in execution.</Em></H2>
          <p className="mb-10 max-w-2xl text-[15px] leading-relaxed text-soft">
            Four industries, anonymized and stated plainly — what the business needed,
            what I owned, and the system that came out of it.
          </p>
        </Reveal>
        <div className="grid items-stretch gap-6 md:grid-cols-2">
          {INDUSTRIES.map((x, i) => (
            <Reveal key={x.t} delay={(i % 2) * 0.08} className="flex min-w-0">
              <Card className="hover:-translate-y-0">
                <p className="mb-1 font-mono text-[10px] uppercase tracking-[0.2em] text-gold">{String(i + 1).padStart(2, "0")} · Industry</p>
                <h3 className="mb-3 font-serif text-xl text-ink">{x.t}</h3>
                <p className="mb-2 text-[13.5px] leading-relaxed text-soft"><b className="text-ink">The need:</b> {x.need}</p>
                <p className="mb-2 text-[13.5px] leading-relaxed text-soft"><b className="text-ink">What I owned:</b> {x.did}</p>
                <p className="flex-1 text-[13.5px] leading-relaxed text-soft"><b className="text-ink">The system:</b> {x.sys}</p>
                <p className="mt-4 border-t border-line pt-3 font-mono text-[10px] uppercase tracking-[0.15em] text-soft">
                  {x.verified ? "From verified experience · details anonymized" : "Intended benefit · not yet verified"}
                </p>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
