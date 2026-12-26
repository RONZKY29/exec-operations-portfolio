"use client";

import { useMemo, useState } from "react";
import DemoShell, { Panel, Badge, Empty } from "@/components/DemoShell";

const STAGES = ["Inquiry", "Onboarding", "Requirements", "In progress", "Completed"] as const;
type Stage = (typeof STAGES)[number];
type Client = {
  id: number; name: string; service: string; owner: string; stage: Stage; next: string;
  reqs: { t: string; done: boolean }[];
  timeline: { when: string; what: string }[];
};

const INIT: Client[] = [
  { id: 1, name: "Cedar & Co.", service: "Quarterly advisory", owner: "Leo Tan", stage: "In progress", next: "Fri — monthly check-in",
    reqs: [{ t: "Signed engagement letter", done: true }, { t: "Access to shared drive", done: true }, { t: "Q4 figures received", done: false }],
    timeline: [{ when: "Mon", what: "Kickoff recap sent" }, { when: "Wed", what: "Requested Q4 figures" }] },
  { id: 2, name: "Northgate Clinic", service: "Operations retainer", owner: "Maya Santos", stage: "Requirements", next: "Tue — requirements call",
    reqs: [{ t: "Intake form", done: true }, { t: "Current SOP samples", done: false }, { t: "Tool access list", done: false }],
    timeline: [{ when: "Thu", what: "Onboarding pack delivered" }] },
  { id: 3, name: "Bluewater Retail", service: "Reporting setup", owner: "Leo Tan", stage: "Onboarding", next: "Mon — welcome call",
    reqs: [{ t: "Signed engagement letter", done: false }, { t: "Billing details", done: false }],
    timeline: [{ when: "Fri", what: "Proposal accepted" }] },
  { id: 4, name: "Summit Legal", service: "Executive support", owner: "Maya Santos", stage: "Inquiry", next: "Awaiting reply",
    reqs: [{ t: "Discovery call booked", done: false }],
    timeline: [{ when: "Tue", what: "Inbound inquiry received" }] },
  { id: 5, name: "Alder Foods", service: "Process documentation", owner: "Leo Tan", stage: "Completed", next: "—",
    reqs: [{ t: "All deliverables handed over", done: true }],
    timeline: [{ when: "Last wk", what: "Handover pack delivered" }, { when: "Last wk", what: "Closing review — happy" }] },
];

export default function Page() {
  const [clients, setClients] = useState(INIT);
  const [sel, setSel] = useState<number | null>(1);
  const [owner, setOwner] = useState("All");
  const [draft, setDraft] = useState(false);

  const shown = useMemo(() => clients.filter((c) => owner === "All" || c.owner === owner), [clients, owner]);
  const c = clients.find((x) => x.id === sel) ?? null;
  const advance = (id: number) =>
    setClients((cs) => cs.map((x) => {
      if (x.id !== id) return x;
      const i = STAGES.indexOf(x.stage);
      return i < STAGES.length - 1 ? { ...x, stage: STAGES[i + 1], timeline: [{ when: "Now", what: `Moved to ${STAGES[i + 1]} (demo)` }, ...x.timeline] } : x;
    }));
  const toggleReq = (ci: number, ri: number) =>
    setClients((cs) => cs.map((x) => (x.id === ci ? { ...x, reqs: x.reqs.map((r, j) => (j === ri ? { ...r, done: !r.done } : r)) } : x)));

  return (
    <DemoShell title="Client Operations Hub" tag="Demo 02 · Harborline Group">
      <div className="mb-5 flex flex-wrap items-center gap-2">
        {["All", "Maya Santos", "Leo Tan"].map((o) => (
          <button key={o} onClick={() => setOwner(o)} aria-pressed={owner === o}
            className={`rounded-full border px-4 py-1.5 text-[12px] transition ${owner === o ? "border-transparent bg-brand text-bg" : "border-line text-soft hover:border-soft"}`}>
            {o}
          </button>
        ))}
        <span className="ml-auto font-mono text-[10.5px] text-soft">{shown.length} clients · stage changes are local demo state</span>
      </div>

      {/* pipeline */}
      <div className="mb-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
        {STAGES.map((st) => (
          <div key={st} className="min-w-0 rounded-2xl border border-line bg-surface p-3">
            <p className="mb-2.5 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.12em] text-soft">
              {st}<Badge tone="info">{shown.filter((x) => x.stage === st).length}</Badge>
            </p>
            <div className="space-y-2">
              {shown.filter((x) => x.stage === st).map((x) => (
                <button key={x.id} onClick={() => setSel(x.id)} aria-pressed={sel === x.id}
                  className={`w-full rounded-xl border p-3 text-left transition ${sel === x.id ? "border-brand bg-tint/60" : "border-line hover:border-soft"}`}>
                  <span className="block text-[13px] font-semibold text-ink">{x.name}</span>
                  <span className="block truncate font-mono text-[10px] text-soft">{x.service}</span>
                </button>
              ))}
              {shown.filter((x) => x.stage === st).length === 0 && <p className="py-3 text-center font-mono text-[10px] text-soft">—</p>}
            </div>
          </div>
        ))}
      </div>

      {/* detail */}
      {c ? (
        <div className="grid items-start gap-6 lg:grid-cols-5">
          <Panel title={`Client profile — ${c.name}`} className="lg:col-span-3"
            right={<div className="flex gap-2"><Badge tone="ok">{c.stage}</Badge><Badge tone="muted">{c.owner}</Badge></div>}>
            <p className="mb-4 text-[13.5px] text-soft"><b className="text-ink">Service:</b> {c.service} · <b className="text-ink">Next:</b> {c.next}</p>
            <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.15em] text-soft">Requirements tracker</p>
            <div className="mb-4 space-y-1.5">
              {c.reqs.map((r, j) => (
                <label key={r.t} className="flex items-center gap-3 rounded-xl border border-line px-3.5 py-2.5">
                  <input type="checkbox" checked={r.done} onChange={() => toggleReq(c.id, j)} className="h-4 w-4 accent-[rgb(var(--brand))]" />
                  <span className={`text-[13px] ${r.done ? "text-soft line-through" : "text-ink"}`}>{r.t}</span>
                  {!r.done && <Badge tone="warn">pending</Badge>}
                </label>
              ))}
            </div>
            <div className="flex flex-wrap gap-2">
              {c.stage !== "Completed" && (
                <button onClick={() => advance(c.id)} className="rounded-full bg-brand px-4 py-1.5 text-[12px] font-semibold text-bg hover:opacity-90">
                  Advance stage →
                </button>
              )}
              <button onClick={() => setDraft(true)} className="rounded-full border border-line px-4 py-1.5 text-[12px] text-soft hover:border-soft">
                Prepare sample follow-up
              </button>
            </div>
            {draft && (
              <div className="mt-4 rounded-xl bg-tint/60 p-4">
                <p className="mb-1.5 font-mono text-[9.5px] uppercase tracking-[0.15em] text-gold">Sample draft · never sent — approval would come first</p>
                <p className="text-[13px] leading-relaxed text-ink/90">
                  Hi {c.name.split(" ")[0]} team — quick nudge on {c.reqs.find((r) => !r.done)?.t.toLowerCase() ?? "the next step"} so we can keep
                  {" "}{c.service.toLowerCase()} on schedule. Happy to jump on a call if easier. — Ronric
                </p>
                <button onClick={() => setDraft(false)} className="mt-2.5 rounded-full border border-line px-3 py-1 font-mono text-[10px] text-soft hover:border-soft">discard</button>
              </div>
            )}
          </Panel>

          <div className="flex min-w-0 flex-col gap-6 lg:col-span-2">
            <Panel title="Communication timeline">
              <div className="space-y-2">
                {c.timeline.map((e, i) => (
                  <div key={i} className="flex gap-3 rounded-xl border border-line px-3.5 py-2.5">
                    <span className="w-14 shrink-0 font-mono text-[10.5px] text-gold">{e.when}</span>
                    <span className="text-[13px] text-ink/90">{e.what}</span>
                  </div>
                ))}
              </div>
            </Panel>
            <Panel title="CRM summary">
              <div className="space-y-2">
                {STAGES.map((st) => {
                  const n = clients.filter((x) => x.stage === st).length;
                  return (
                    <div key={st} className="flex items-center gap-3">
                      <span className="w-28 shrink-0 text-[12px] text-soft">{st}</span>
                      <span className="h-2 rounded-full bg-brand/70" style={{ width: `${n * 18 + 4}%` }} aria-hidden />
                      <span className="font-mono text-[11px] text-ink">{n}</span>
                    </div>
                  );
                })}
              </div>
              <p className="mt-4 border-t border-line pt-3 font-mono text-[10px] uppercase tracking-[0.12em] text-soft">
                2 follow-ups due this week · 0 missed deadlines
              </p>
            </Panel>
          </div>
        </div>
      ) : (
        <Empty>Select a client card above to open its profile, requirements and timeline.</Empty>
      )}
    </DemoShell>
  );
}
