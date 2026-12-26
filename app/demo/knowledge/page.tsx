"use client";

import { useMemo, useState } from "react";
import DemoShell, { Panel, Badge, Empty } from "@/components/DemoShell";

type Doc = { id: number; t: string; cat: string; owner: string; reviewed: string; status: "Approved" | "Draft"; body: string; history: string[] };

const DOCS: Doc[] = [
  { id: 1, t: "Client onboarding SOP", cat: "Client service", owner: "Maya Santos", reviewed: "Dec 10", status: "Approved",
    body: "1. Send welcome pack within 24h of signature.\n2. Collect access list and billing details via intake form.\n3. Book kickoff inside 5 business days.\n4. Log everything in the client record — no email-only decisions.",
    history: ["v3 · Dec 10 — added billing step", "v2 · Oct 02 — intake form linked", "v1 · Aug 14 — first approved version"] },
  { id: 2, t: "Weekly executive briefing — format", cat: "Executive support", owner: "Ronric M.", reviewed: "Dec 18", status: "Approved",
    body: "Structure: (1) what needs a decision, (2) what moved, (3) what's blocked, (4) the week ahead.\nOne page. Numbers verified against the source before sending. Delivered Monday 7:30am.",
    history: ["v2 · Dec 18 — decisions moved to top", "v1 · Nov 05 — first approved version"] },
  { id: 3, t: "Vendor payment approval flow", cat: "Finance ops", owner: "Leo Tan", reviewed: "Nov 28", status: "Approved",
    body: "All vendor payments above the agreed threshold require written approval from the account owner.\nApprovals are logged with date, approver and context. No exceptions on Fridays.",
    history: ["v1 · Nov 28 — first approved version"] },
  { id: 4, t: "Social media crisis response", cat: "Marketing", owner: "Priya Nair", reviewed: "—", status: "Draft",
    body: "DRAFT — not yet approved for use.\nProposed: acknowledge within 2h, route to owner, no improvised public statements.",
    history: ["v0 · in review — awaiting leadership sign-off"] },
];

const DECISIONS = [
  { d: "Move client files to the shared portal", who: "Dana Cruz", when: "Dec 15", why: "Version chaos on email attachments" },
  { d: "Cap new client intake at 2/month in Q1", who: "Dana Cruz", when: "Dec 08", why: "Protect delivery quality during migration" },
  { d: "Adopt the one-page briefing format", who: "Leadership", when: "Nov 05", why: "Meetings were re-litigating known facts" },
];

const HANDOVER = [
  { t: "Reporting pipeline — runbook", note: "Anyone on ops can re-run the weekly numbers; steps documented with screenshots." },
  { t: "Executive calendar rules", note: "Booking rules, VIP list and decline templates — usable from day one." },
];

export default function Page() {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("All");
  const [sel, setSel] = useState<number>(1);
  const [checkpoint, setCheckpoint] = useState<string | null>(null);

  const cats = ["All", ...Array.from(new Set(DOCS.map((d) => d.cat)))];
  const shown = useMemo(
    () => DOCS.filter((d) => (cat === "All" || d.cat === cat) && d.t.toLowerCase().includes(q.toLowerCase())),
    [q, cat]
  );
  const doc = DOCS.find((d) => d.id === sel);

  return (
    <DemoShell title="Business Knowledge Center" tag="Demo 04 · Harborline Group">
      <div className="grid items-start gap-6 lg:grid-cols-4">
        {/* rail */}
        <div className="flex min-w-0 flex-col gap-6">
          <Panel title="Library">
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search SOPs…" aria-label="Search documents"
              className="mb-3 w-full rounded-xl border border-line bg-bg px-3.5 py-2 text-[13px] text-ink placeholder-soft/70 outline-none focus:border-brand" />
            <div className="mb-3 flex flex-wrap gap-1.5">
              {cats.map((c) => (
                <button key={c} onClick={() => setCat(c)} aria-pressed={cat === c}
                  className={`rounded-full border px-3 py-1 text-[11px] transition ${cat === c ? "border-transparent bg-brand text-bg" : "border-line text-soft hover:border-soft"}`}>
                  {c}
                </button>
              ))}
            </div>
            <div className="space-y-1.5">
              {shown.map((d) => (
                <button key={d.id} onClick={() => setSel(d.id)} aria-pressed={sel === d.id}
                  className={`w-full rounded-xl border p-3 text-left transition ${sel === d.id ? "border-brand bg-tint/60" : "border-line hover:border-soft"}`}>
                  <span className="mb-0.5 flex items-center justify-between gap-2">
                    <span className="truncate text-[13px] font-medium text-ink">{d.t}</span>
                    <Badge tone={d.status === "Approved" ? "ok" : "warn"}>{d.status}</Badge>
                  </span>
                  <span className="block font-mono text-[9.5px] text-soft">{d.cat} · {d.owner}</span>
                </button>
              ))}
              {shown.length === 0 && <Empty>No documents match — clear the search or pick another category.</Empty>}
            </div>
          </Panel>
        </div>

        {/* preview */}
        <div className="min-w-0 lg:col-span-2">
          {doc && (
            <Panel title={`Document — ${doc.t}`}
              right={<div className="flex gap-2"><Badge tone={doc.status === "Approved" ? "ok" : "warn"}>{doc.status}</Badge><Badge tone="muted">reviewed {doc.reviewed}</Badge></div>}>
              <pre className="mb-5 whitespace-pre-wrap rounded-xl bg-tint/60 p-4 font-sans text-[13.5px] leading-relaxed text-ink/90">{doc.body}</pre>
              <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.15em] text-soft">Revision history</p>
              <div className="mb-5 space-y-1.5">
                {doc.history.map((h) => (
                  <p key={h} className="rounded-lg border border-line px-3 py-2 font-mono text-[11px] text-soft">{h}</p>
                ))}
              </div>
              <button onClick={() => setCheckpoint(`Checkpoint saved for “${doc.t}” — ${doc.status.toLowerCase()} v snapshot (local demo state)`)}
                className="rounded-full bg-brand px-4 py-1.5 text-[12px] font-semibold text-bg hover:opacity-90">
                Create sample checkpoint
              </button>
              {checkpoint && <p className="mt-3 rounded-xl border border-brand/30 bg-tint/60 px-3.5 py-2 text-[12px] text-ink/90">{checkpoint}</p>}
            </Panel>
          )}
        </div>

        {/* decisions + handover */}
        <div className="flex min-w-0 flex-col gap-6">
          <Panel title="Decisions log" right={<Badge tone="info">synthetic</Badge>}>
            <div className="space-y-2.5">
              {DECISIONS.map((d) => (
                <div key={d.d} className="rounded-xl border border-line p-3">
                  <p className="mb-0.5 text-[12.5px] font-medium leading-snug text-ink">{d.d}</p>
                  <p className="font-mono text-[9.5px] text-soft">{d.who} · {d.when}</p>
                  <p className="mt-1 text-[11.5px] leading-snug text-soft">{d.why}</p>
                </div>
              ))}
            </div>
          </Panel>
          <Panel title="Continuity & handover">
            <div className="space-y-2.5">
              {HANDOVER.map((h) => (
                <div key={h.t} className="rounded-xl border border-line p-3">
                  <p className="mb-0.5 text-[12.5px] font-medium text-ink">{h.t}</p>
                  <p className="text-[11.5px] leading-snug text-soft">{h.note}</p>
                </div>
              ))}
            </div>
            <p className="mt-3 font-mono text-[9.5px] uppercase tracking-[0.12em] text-soft">The test: could someone run this without me? If not, it isn&apos;t done.</p>
          </Panel>
        </div>
      </div>
    </DemoShell>
  );
}
