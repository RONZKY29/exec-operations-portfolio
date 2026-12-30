"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { motion, AnimatePresence, useInView, useReducedMotion } from "framer-motion";
import { Reveal, Kicker, H2, Em, Card, Btn, EASE } from "./ui";
import { Magnetic } from "./fx";
import Atmosphere from "./Atmosphere";

const ENGINEERING = "https://portfolio-website-five-delta-67.vercel.app";

/* ================= SELECTED WORK ================= */

const DEMOS = [
  { href: "/demo/executive", shot: "/screens/executive.png", t: "Executive Command Center", problem: "A CEO's day scattered across apps, inboxes and memory.", approach: "One calm cockpit: today's meetings, priorities, approvals and briefing — with follow-ups that never slip.", tag: "Executive support" },
  { href: "/demo/clients", shot: "/screens/clients.png", t: "Client Operations Hub", problem: "Clients falling through the cracks between onboarding and delivery.", approach: "A pipeline, requirement checklists and a communication timeline that make every client's status visible at a glance.", tag: "Client management" },
  { href: "/demo/team", shot: "/screens/team.png", t: "Team Operations Hub", problem: "Nobody quite sure who owns what, or what's blocked.", approach: "Roster, tasks, milestones and workload in one board — accountability without micromanagement.", tag: "Team coordination" },
  { href: "/demo/knowledge", shot: "/screens/knowledge.png", t: "Business Knowledge Center", problem: "Processes that live in one person's head.", approach: "An SOP library with owners, review dates, decision logs and handover notes — continuity by design.", tag: "Documentation & continuity" },
  { href: "/demo/intelligence", shot: "/screens/intelligence.png", t: "AI Executive Intelligence", problem: "Leaders drowning in notes, reports and unread threads.", approach: "AI-assisted briefs, action-item extraction and priority recommendations — every output drafted for human review, never auto-sent.", tag: "AI, human-in-the-loop", featured: true },
];

export function Work() {
  return (
    <section id="work" className="mx-auto max-w-6xl px-6 py-20">
      <Reveal>
        <Kicker n="04">Selected work</Kicker>
        <H2>From executive priorities to <Em>operational systems.</Em></H2>
        <p className="mb-10 max-w-2xl text-[15px] leading-relaxed text-soft">
          One anonymized case from real production work, then five interactive
          demonstrations you can open and use — all clearly labeled, all fictional data.
        </p>
      </Reveal>

      {/* flagship: real anonymized case */}
      <Reveal className="mb-6">
        <Card className="hover:-translate-y-0 md:p-8">
          <span aria-hidden className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-gold/70 via-brand/50 to-gold/0" />
          <div className="mb-2 flex flex-wrap items-center gap-3">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-gold">Flagship · from verified experience</p>
            <span className="rounded-full border border-brand/40 px-3 py-0.5 font-mono text-[10px] uppercase tracking-wider text-brand">Real work · anonymized</span>
          </div>
          <h3 className="mb-3 font-serif text-2xl text-ink md:text-3xl">The executive back office that runs itself</h3>
          <div className="grid gap-6 md:grid-cols-3">
            <p className="text-[13.5px] leading-relaxed text-soft"><b className="text-ink">Context:</b> a care-and-consulting firm whose leadership spent evenings on coordination — applications, registrations, referrals, follow-ups.</p>
            <p className="text-[13.5px] leading-relaxed text-soft"><b className="text-ink">Role:</b> executive support with full operational ownership: calendar, inbox triage, client communications and the trackers behind them.</p>
            <p className="text-[13.5px] leading-relaxed text-soft"><b className="text-ink">System:</b> self-updating trackers and templated workflows that cut routine administrative time — built so the team runs them without me.</p>
          </div>
          <p className="mt-5 border-t border-line pt-4 font-serif text-[15px] italic leading-relaxed text-soft">
            The goal of great executive support is making the role smaller.
          </p>
        </Card>
      </Reveal>

      {/* demo grid: two pairs + featured */}
      <div className="grid items-stretch gap-6 md:grid-cols-2">
        {DEMOS.map((d, i) => (
          <Reveal key={d.href} delay={(i % 2) * 0.08} className={`flex min-w-0 ${d.featured ? "md:col-span-2" : ""}`}>
            <Card flush className="group">
              <a href={d.href} className={`relative block overflow-hidden border-b border-line bg-tint ${d.featured ? "aspect-[21/8]" : "aspect-[16/9]"}`} tabIndex={-1} aria-hidden>
                <Image
                  src={d.shot}
                  alt=""
                  width={1920}
                  height={1200}
                  sizes={d.featured ? "(min-width: 1152px) 1104px, 100vw" : "(min-width: 768px) 560px, 100vw"}
                  className="h-full w-full object-cover object-top transition-transform duration-[1400ms] ease-out group-hover:scale-[1.045]"
                />
                <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-brand/[0.12] to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                <span className="absolute right-3 top-3 rounded-full bg-bg/85 px-3 py-0.5 font-mono text-[9.5px] uppercase tracking-wider text-soft backdrop-blur-sm">
                  Interactive demo · fictional data
                </span>
              </a>
              <div className="flex flex-1 flex-col p-6">
                <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.2em] text-gold">{d.tag}</p>
                <h3 className="mb-2 font-serif text-xl text-ink md:text-2xl">{d.t}</h3>
                <p className="mb-1.5 text-[13.5px] leading-relaxed text-soft"><b className="text-ink">The problem:</b> {d.problem}</p>
                <p className="flex-1 text-[13.5px] leading-relaxed text-soft"><b className="text-ink">The system:</b> {d.approach}</p>
                <div className="mt-5 flex items-center justify-between border-t border-line pt-4">
                  <Magnetic>
                    <a href={d.href} className="inline-flex min-h-[40px] items-center rounded-full bg-brand px-5 text-[13px] font-semibold text-bg transition hover:opacity-90">
                      Explore the demo →
                    </a>
                  </Magnetic>
                  <span className="font-mono text-[10px] text-soft">runs in your browser</span>
                </div>
              </div>
            </Card>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ================= METHODOLOGY ================= */

const STAGES = [
  ["Understand", "Learn leadership priorities, current workflows, business needs and constraints — before changing anything.", "Example: a week of shadowing the calendar and inbox reveals which meetings produce decisions and which produce only follow-ups."],
  ["Organize", "Establish responsibilities, documentation, SOPs and accountability so the current work runs reliably.", "Example: every recurring client task gets an owner, a checklist and a due rhythm — visible to the whole team."],
  ["Optimize", "Identify bottlenecks, duplicated effort, unnecessary manual work and risk.", "Example: three separate status spreadsheets become one — because two of them were copies nobody trusted."],
  ["Automate", "Apply tools, integrations and AI only where there is a justified operational benefit.", "Example: the weekly report assembles itself from live data; a human still reads it before it goes anywhere."],
  ["Scale", "Build repeatable processes, documented handovers, support and ongoing improvement.", "Example: the handover doc that lets a new hire run the process in week one — without me in the room."],
] as const;

export function Approach() {
  const [sel, setSel] = useState(0);
  return (
    <section id="approach" className="border-y border-line bg-tint/50 py-20">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <Kicker n="05">Signature methodology</Kicker>
          <H2>Understand first. <Em>Improve deliberately.</Em></H2>
        </Reveal>
        <div className="relative mt-10">
          <span aria-hidden className="absolute left-[7%] right-[7%] top-[18px] hidden h-px overflow-visible bg-line md:block">
            <motion.span
              className="absolute inset-y-0 left-0 bg-brand"
              animate={{ width: `${(sel / (STAGES.length - 1)) * 100}%` }}
              transition={{ duration: 0.45, ease: EASE }}
            />
          </span>
          {/* plain toggle buttons, not ARIA tabs — no roving-tabindex contract to break */}
          <div role="group" aria-label="Methodology stages" className="relative grid grid-cols-2 gap-y-6 sm:grid-cols-5">
            {STAGES.map(([t], i) => (
              <button
                key={t}
                aria-pressed={sel === i}
                onClick={() => setSel(i)}
                className="group flex flex-col items-center gap-2.5 px-2"
              >
                <span aria-hidden className={`flex h-9 w-9 items-center justify-center rounded-full border-2 font-mono text-[12px] transition ${i <= sel ? "border-brand bg-brand text-bg" : "border-line bg-surface text-soft group-hover:border-soft"}`}>
                  {i + 1}
                </span>
                <span className={`text-[13px] transition ${sel === i ? "font-semibold text-brand" : "text-soft group-hover:text-ink"}`}>{t}</span>
              </button>
            ))}
          </div>
        </div>
        <div aria-live="polite">
        <AnimatePresence mode="wait">
          <motion.div
            key={sel}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.3, ease: EASE }}
            className="mt-8 rounded-2xl border border-line bg-surface p-7"
          >
            <h3 className="mb-2 font-serif text-xl text-ink">{STAGES[sel][0]}</h3>
            <p className="mb-3 max-w-2xl text-[14px] leading-relaxed text-soft">{STAGES[sel][1]}</p>
            <p className="max-w-2xl rounded-xl bg-tint px-4 py-3 text-[13px] leading-relaxed text-soft">{STAGES[sel][2]}</p>
          </motion.div>
        </AnimatePresence>
        </div>
        <p className="mt-5 max-w-2xl text-[13px] italic leading-relaxed text-soft">
          Human-first, process-first: automation is stage four, not stage one — and plenty of good systems never need it.
        </p>
      </div>
    </section>
  );
}

/* ================= TECHNOLOGY BRIDGE ================= */

const FLOW = [
  ["Inputs", ["Executive requests", "Emails & meetings", "Forms & client needs", "Business data"]],
  ["Operations layer", ["Prioritization", "Assignments & approvals", "SOPs & client workflows", "Progress tracking"]],
  ["Technology layer", ["Structured, reliable data", "Automation", "AI assistance", "Reporting"]],
  ["Outputs", ["Clear executive briefings", "Accountable tasks", "Client visibility", "Better decisions"]],
] as const;

export function Bridge() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-20">
      <Reveal>
        <Kicker n="06">Technology as a business enabler</Kicker>
        <H2>The bridge between <Em>leadership and technology.</Em></H2>
        <p className="mb-10 max-w-2xl text-[15px] leading-relaxed text-soft">
          Technology sits inside the operation, not on top of it. Judgment and approvals
          stay human at every consequential step — the tools just make the path shorter.
        </p>
      </Reveal>
      <div className="grid items-stretch gap-4 md:grid-cols-4">
        {FLOW.map(([t, items], i) => (
          <Reveal key={t} delay={i * 0.1} className="relative flex min-w-0">
            <Card className="hover:-translate-y-0">
              <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.2em] text-gold">{String(i + 1).padStart(2, "0")} · {t}</p>
              <ul className="flex-1 space-y-2">
                {items.map((x) => (
                  <li key={x} className="flex gap-2 text-[13px] leading-snug text-soft">
                    <span aria-hidden className="text-brand">—</span>{x}
                  </li>
                ))}
              </ul>
              {i === 1 && <p className="mt-4 border-t border-line pt-2.5 font-mono text-[9.5px] uppercase tracking-[0.15em] text-brand">human judgment lives here</p>}
            </Card>
            {i < 3 && (
              <span aria-hidden className="absolute -right-3.5 top-1/2 z-10 hidden -translate-y-1/2 text-soft md:block">
                <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
              </span>
            )}
          </Reveal>
        ))}
      </div>
      <Reveal className="mt-8">
        <p className="text-[13.5px] leading-relaxed text-soft">
          Want the deeper engineering evidence — live pipelines, AI agents, source code?{" "}
          <a href={ENGINEERING} className="font-semibold text-brand underline decoration-line underline-offset-4 hover:decoration-brand">
            Explore my automation &amp; AI engineering portfolio →
          </a>
        </p>
      </Reveal>
    </section>
  );
}

/* ================= SERVICES ================= */

const PLANS = [
  ["Executive Support Partner", "Ongoing executive coordination: communications, calendar, priorities, research and administrative ownership — the dependable right hand.", "For leaders who need their week back"],
  ["Operations & Business Management", "Projects, team coordination, CRM, client delivery, SOPs, reporting and continuous operational improvement.", "For businesses that need structure"],
  ["Technology-Enabled Transformation", "Workflow mapping, automation, reporting systems, AI assistance and implementation support — practical, approved, measured.", "For teams ready to modernize"],
] as const;

export function Services() {
  return (
    <section id="services" className="border-y border-line bg-tint/50 py-20">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <Kicker n="07">Services · working together</Kicker>
          <H2>Flexible support for <Em>ambitious leaders.</Em></H2>
        </Reveal>
        <div className="mt-10 grid items-stretch gap-6 md:grid-cols-3">
          {PLANS.map(([t, body, who], i) => (
            <Reveal key={t} delay={i * 0.08} className="flex min-w-0">
              <Card className="group">
                <span aria-hidden className="absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-gradient-to-r from-gold/70 to-brand/50 transition-transform duration-500 ease-out group-hover:scale-x-100" />
                <div className="mb-1 grid min-h-8 grid-cols-[1fr_auto] items-start gap-2">
                  <span className="font-serif text-[15px] italic text-gold">{String(i + 1).padStart(2, "0")}</span>
                  <span className="text-right font-mono text-[10px] uppercase tracking-wider text-soft">{who}</span>
                </div>
                <h3 className="mb-3 font-serif text-xl text-ink">{t}</h3>
                <p className="flex-1 text-[14px] leading-relaxed text-soft">{body}</p>
                <a href="#contact" className="mt-6 inline-flex min-h-[44px] items-center justify-center rounded-full border border-transparent bg-brand px-5 text-[13.5px] font-semibold text-bg transition hover:opacity-90">
                  Start the conversation →
                </a>
              </Card>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-10">
          <div className="grid gap-4 rounded-2xl border border-line bg-surface p-6 sm:grid-cols-4">
            {[["01", "Discovery conversation"], ["02", "Understand scope & priorities"], ["03", "Agreed engagement"], ["04", "Structured delivery & visibility"]].map(([n, t]) => (
              <div key={n} className="flex items-start gap-3">
                <span className="font-mono text-[11px] text-gold">{n}</span>
                <span className="text-[13.5px] font-medium leading-snug text-ink">{t}</span>
              </div>
            ))}
          </div>
          <p className="mt-4 font-mono text-[10.5px] uppercase tracking-[0.15em] text-soft">
            Scope, terms and tools are agreed per engagement — proposed working practices, shaped to your business.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

/* ================= ABOUT + TRUST ================= */

export function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-6 py-20">
      <div className="grid items-center gap-12 md:grid-cols-5">
        <Reveal className="md:col-span-3">
          <Kicker n="08">About Ronric</Kicker>
          <H2>An executive partner with an <Em>engineer&apos;s mindset.</Em></H2>
          <p className="mb-5 max-w-lg text-[15px] leading-relaxed text-soft">
            I&apos;m Ronric Manguiat, a Computer Engineering graduate with experience supporting
            executives, coordinating business operations, and building technology solutions
            across different industries. My approach combines organized executive support,
            practical process management, and technology-driven improvement.
          </p>
          <p className="mb-7 max-w-lg text-[15px] leading-relaxed text-soft">
            I believe the best systems start with understanding how people actually work —
            then making their processes clearer, more reliable, and easier to scale.
          </p>
          <div className="mb-7 space-y-2.5">
            {[["Executive operations", "calendar, communications, coordination and ownership for leadership teams"],
              ["Agency data & automation", "multi-brand reporting pipelines and performance visibility, in production"],
              ["Technical development", "automation, dashboards and AI systems — the engineering behind the operations"]].map(([t, d]) => (
              <p key={t} className="flex gap-3 text-[13.5px] leading-relaxed text-soft">
                <span aria-hidden className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
                <span><b className="text-ink">{t}</b> — {d}</span>
              </p>
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Magnetic>
              <Btn href="#contact" primary>Let&apos;s work together</Btn>
            </Magnetic>
            <Btn href={ENGINEERING}>Engineering portfolio →</Btn>
            <a
              href={`${ENGINEERING}/Ronric-Manguiat-Resume.pdf`}
              className="inline-flex min-h-[44px] items-center font-mono text-[12px] uppercase tracking-[0.12em] text-soft underline decoration-line underline-offset-4 transition hover:text-ink"
            >
              View résumé ↗
            </a>
          </div>
        </Reveal>
        <Reveal delay={0.15} className="md:col-span-2">
          <div className="rounded-2xl border border-line bg-surface p-6">
            <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.25em] text-gold">Professional standards</p>
            {[["Confidentiality by default", "appropriate access, discretion with everything I touch"],
              ["Documented ownership", "clear updates, written processes, no single points of failure"],
              ["Proactive communication", "you hear about problems from me first, with options"],
              ["Human approval", "consequential or external actions always pass a human gate"],
              ["Responsible AI", "AI drafts, humans decide — outputs verified before they matter"]].map(([t, d]) => (
              <p key={t} className="mb-3 text-[13px] leading-relaxed text-soft">
                <b className="block text-ink">{t}</b>{d}
              </p>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ================= CONTACT FINALE ================= */

const NEEDS = ["Executive support", "Business operations", "Technology transformation", "Not sure yet"];

function MarqueeSet() {
  return (
    <span aria-hidden className="flex w-max shrink-0 items-center gap-10 pr-10">
      <span className="whitespace-nowrap font-serif text-[9vw] font-light italic leading-none text-ink/85 md:text-[4.4vw]">Run better.</span>
      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-gold/50" />
      <span className="whitespace-nowrap font-serif text-[9vw] font-light italic leading-none text-ink/85 md:text-[4.4vw]">Decide faster.</span>
      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-gold/50" />
    </span>
  );
}

export function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [need, setNeed] = useState(NEEDS[0]);
  const [ctx, setCtx] = useState("");
  const [hp, setHp] = useState(""); // honeypot — humans never see it
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [hint, setHint] = useState("");
  const sec = useRef<HTMLElement>(null);
  const inView = useInView(sec, { margin: "-10%" });
  const reduce = useReducedMotion();
  const mailtoFallback = () => {
    const body = encodeURIComponent(`Name: ${name}\nWork email: ${email}\nCompany: ${company}\nNeed: ${need}\n\n${ctx}`);
    window.location.href = `mailto:ronricmanguiat29@gmail.com?subject=${encodeURIComponent("Working together — " + (company || name || "inquiry"))}&body=${body}`;
  };
  const send = async () => {
    if (status === "sending") return;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || ctx.trim().length < 10) {
      setHint("Add a valid email and a few lines of context, and I'll take it from there.");
      return;
    }
    setHint("");
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, company, need, message: ctx, website: hp }),
      });
      if (res.ok) {
        setStatus("sent");
        return;
      }
      // not configured / rate limited / down — open the visitor's email app instead
      setStatus("idle");
      setHint("Direct send is unavailable right now — I've opened your email app pre-filled; or write me at the address below.");
      mailtoFallback();
    } catch {
      setStatus("idle");
      setHint("Direct send is unavailable right now — I've opened your email app pre-filled; or write me at the address below.");
      mailtoFallback();
    }
  };
  return (
    <section ref={sec} id="contact" className="relative isolate overflow-hidden border-t border-line pt-16">
      <div aria-hidden className="absolute inset-0 z-0 bg-gradient-to-b from-bg via-tint/70 to-bg" />
      <div aria-hidden className="absolute inset-0 z-0">
        <Atmosphere variant="contact" />
      </div>
      <div className="relative z-10">
        {/* one-voice serif marquee */}
        <div aria-hidden className="overflow-hidden whitespace-nowrap py-3">
          <motion.div
            className="flex w-max"
            animate={inView && !reduce ? { x: ["0%", "-50%"] } : undefined}
            transition={{ duration: 34, ease: "linear", repeat: Infinity }}
          >
            <MarqueeSet />
            <MarqueeSet />
          </motion.div>
        </div>
        <div aria-hidden className="relative mx-auto mb-12 mt-4 h-px w-full max-w-3xl">
          <span className="absolute inset-0 bg-gradient-to-r from-gold/0 via-gold/70 to-gold/0" />
          <span className="absolute inset-x-10 -top-[3px] h-[7px] bg-gold/30 blur-[7px]" />
        </div>

        <div className="mx-auto max-w-3xl px-6 text-center">
          <Reveal>
            <Kicker n="09">Contact</Kicker>
            <H2>Let&apos;s make your business <Em>run better.</Em></H2>
            <p className="mx-auto mb-10 max-w-xl text-[15px] leading-relaxed text-soft">
              Tell me a little about your business and what&apos;s eating your time —
              it goes straight to my inbox, and I reply within one business day.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="relative rounded-2xl border border-line bg-surface p-6 text-left shadow-xl shadow-brand/5 md:p-8">
              {status === "sent" ? (
                <div className="py-10 text-center">
                  <span className="relative mx-auto mb-5 flex h-2.5 w-2.5">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand opacity-60" />
                    <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-brand" />
                  </span>
                  <h3 className="mb-2 font-serif text-2xl italic text-ink">Message sent.</h3>
                  <p className="mx-auto max-w-sm text-[14px] leading-relaxed text-soft">
                    Thank you{name.trim() ? `, ${name.trim().split(" ")[0]}` : ""} — it&apos;s in my inbox.
                    You&apos;ll hear from me within one business day.
                  </p>
                </div>
              ) : (
              <>
              <input
                value={hp}
                onChange={(e) => setHp(e.target.value)}
                name="website"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                className="absolute -left-[9999px] h-px w-px opacity-0"
              />
              <div className="mb-4 grid gap-4 sm:grid-cols-2">
                <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" aria-label="Your name"
                  className="min-w-0 rounded-xl border border-line bg-bg px-4 py-3 text-[14px] text-ink placeholder-soft outline-none transition focus:border-brand focus:shadow-[0_0_0_3px_rgb(var(--brand)/0.12)]" />
                <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Work email" aria-label="Work email" type="email"
                  className="min-w-0 rounded-xl border border-line bg-bg px-4 py-3 text-[14px] text-ink placeholder-soft outline-none transition focus:border-brand focus:shadow-[0_0_0_3px_rgb(var(--brand)/0.12)]" />
              </div>
              <input value={company} onChange={(e) => setCompany(e.target.value)} placeholder="Company" aria-label="Company"
                className="mb-4 w-full rounded-xl border border-line bg-bg px-4 py-3 text-[14px] text-ink placeholder-soft outline-none transition focus:border-brand focus:shadow-[0_0_0_3px_rgb(var(--brand)/0.12)]" />
              <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.2em] text-soft">What do you need most?</p>
              <div className="mb-4 flex flex-wrap gap-2">
                {NEEDS.map((n) => (
                  <button key={n} onClick={() => setNeed(n)} aria-pressed={need === n}
                    className={`rounded-full border px-4 py-1.5 text-[12.5px] transition ${need === n ? "border-transparent bg-brand text-bg" : "border-line text-soft hover:border-soft"}`}>
                    {n}
                  </button>
                ))}
              </div>
              <textarea value={ctx} onChange={(e) => setCtx(e.target.value)} rows={4} placeholder="A little context — your business, your team, what's eating the hours…" aria-label="Context"
                className="mb-5 w-full resize-none rounded-xl border border-line bg-bg px-4 py-3 text-[14px] text-ink placeholder-soft outline-none transition focus:border-brand focus:shadow-[0_0_0_3px_rgb(var(--brand)/0.12)]" />
              <div className="flex flex-wrap items-center justify-between gap-3">
                <a href="mailto:ronricmanguiat29@gmail.com" className="font-mono text-[12px] text-soft underline decoration-line underline-offset-4 hover:text-ink">
                  ronricmanguiat29@gmail.com
                </a>
                <Magnetic>
                  <Btn onClick={send} primary className="hover:shadow-[0_0_24px_rgb(var(--brand)/0.25)]">
                    {status === "sending" ? "Sending…" : "Let\u2019s work together →"}
                  </Btn>
                </Magnetic>
              </div>
              {hint && (
                <p role="status" className="mt-4 text-[12.5px] leading-relaxed text-brand">
                  {hint}
                </p>
              )}
              </>
              )}
            </div>
          </Reveal>
        </div>

        {/* balanced footer */}
        <footer className="mx-auto mt-16 max-w-6xl px-6 pb-8">
          <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-t border-line pt-6 font-mono text-[11px] text-soft">
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
              <span className="text-ink">Ronric Manguiat · Executive Operations</span>
              <a href={ENGINEERING} className="transition hover:text-ink">Engineering portfolio ↗</a>
              <a href="https://www.linkedin.com/in/ronricmanguiat" className="transition hover:text-ink">LinkedIn ↗</a>
            </div>
            <div className="flex items-center gap-3">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-brand" />
              </span>
              <span>Available for engagements</span>
              <span aria-hidden className="h-3 w-px bg-line" />
              <span>© 2026</span>
            </div>
          </div>
        </footer>
      </div>
    </section>
  );
}
