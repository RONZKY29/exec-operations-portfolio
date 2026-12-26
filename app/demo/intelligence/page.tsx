"use client";

import { useRef, useState } from "react";
import DemoShell, { Panel, Badge, Empty } from "@/components/DemoShell";

const REQUESTS = [
  { id: "brief", t: "Daily executive brief", src: ["Calendar", "Task board", "Approvals queue"], out: "Morning, Dana. The 11:30 Cedar & Co. meeting is the one to prepare for — two open questions, redlines attached. Three approvals are waiting (oldest due Thursday). Two engagement letters remain unsigned; chase scheduled for Wednesday. Everything else is on rhythm." },
  { id: "followup", t: "Meeting follow-up draft", src: ["Meeting notes", "Attendee list"], out: "Thanks all — recapping the partnership call: we aligned on the Q1 pilot scope; Cedar to send revised terms by Friday; Harborline to confirm resourcing Monday. Open: data-sharing clause (legal review) and launch date. Draft only — a human reviews and sends." },
  { id: "weekly", t: "Weekly operations report", src: ["Task board", "Client pipeline", "Milestones"], out: "Week in review: 4 of 5 projects on track; portal migration holds Jan 15 only if Northgate onboarding closes this week. Client pipeline: 1 new inquiry, 1 completion. Risk to watch: Q1 retreat venue still unconfirmed — decision needed by Friday." },
  { id: "proposal", t: "Workflow improvement proposal", src: ["Process docs", "Time observations"], out: "Proposal: the three status spreadsheets duplicate one another and disagree weekly. Recommend consolidating into the shared tracker with per-owner views. Benefit intended: one source of truth and less reconciliation. Requires: 2h setup, leadership sign-off." },
] as const;

const ACTIONS = [
  { t: "Cedar to send revised terms", who: "External · Cedar", due: "Fri" },
  { t: "Confirm pilot resourcing", who: "Maya Santos", due: "Mon" },
  { t: "Legal review of data-sharing clause", who: "Leo Tan", due: "Wed" },
];

const PRIORITIES = [
  { t: "Close Northgate onboarding", why: "Blocks the Jan 15 portal migration milestone — highest downstream impact.", tone: "warn" as const },
  { t: "Decide Q1 retreat venue", why: "Decision is cheap now, expensive in two weeks — only remaining blocker on the offsite.", tone: "info" as const },
  { t: "Sign-off: onboarding checklist v2", why: "Two past incidents trace to the missing equipment step; approval removes a recurring risk.", tone: "info" as const },
];

type Stage = "idle" | "gathering" | "drafting" | "review" | "done";

export default function Page() {
  const [sel, setSel] = useState(0);
  const [stage, setStage] = useState<Stage>("idle");
  const [approved, setApproved] = useState<boolean | null>(null);
  const [edited, setEdited] = useState<string | null>(null);
  const [audit, setAudit] = useState<string[]>([]);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  const run = () => {
    timers.current.forEach(clearTimeout);
    setApproved(null); setEdited(null); setStage("gathering");
    const stamp = () => new Date().toLocaleTimeString();
    setAudit((a) => [`${stamp()} · run started — mode: scripted simulation (no model, no external calls)`, ...a]);
    timers.current = [
      setTimeout(() => { setStage("drafting"); setAudit((a) => [`${new Date().toLocaleTimeString()} · sources read: ${REQUESTS[sel].src.join(", ")} (fictional)`, ...a]); }, 900),
      setTimeout(() => { setStage("review"); setAudit((a) => [`${new Date().toLocaleTimeString()} · draft assembled — waiting for human review`, ...a]); }, 2000),
    ];
  };
  const decide = (ok: boolean) => {
    setApproved(ok); setStage("done");
    setAudit((a) => [`${new Date().toLocaleTimeString()} · human decision: ${ok ? "approved" : "sent back for edits"} — nothing leaves this page`, ...a]);
  };
  const r = REQUESTS[sel];
  const STAGES: { k: Stage; t: string }[] = [
    { k: "gathering", t: "Gather sources" },
    { k: "drafting", t: "Draft" },
    { k: "review", t: "Human review" },
    { k: "done", t: "Decision logged" },
  ];
  const stageIdx = ["idle", "gathering", "drafting", "review", "done"].indexOf(stage) - 1;

  return (
    <DemoShell title="AI Executive Intelligence" tag="Demo 05 · flagship · Harborline Group">
      <div className="grid items-start gap-6 lg:grid-cols-4">
        {/* request picker */}
        <div className="flex min-w-0 flex-col gap-6">
          <Panel title="Executive requests">
            <div className="space-y-2">
              {REQUESTS.map((x, i) => (
                <button key={x.id} onClick={() => { setSel(i); setStage("idle"); setApproved(null); setEdited(null); }} aria-pressed={sel === i}
                  className={`w-full rounded-xl border p-3 text-left transition ${sel === i ? "border-brand bg-tint/60" : "border-line hover:border-soft"}`}>
                  <span className="block text-[13px] font-medium text-ink">{x.t}</span>
                  <span className="block truncate font-mono text-[9.5px] text-soft">reads: {x.src.join(" · ")}</span>
                </button>
              ))}
            </div>
            <button onClick={run} className="mt-4 w-full rounded-full bg-brand py-2.5 text-[13px] font-semibold text-bg transition hover:opacity-90">
              Run simulated flow →
            </button>
            <p className="mt-2 text-center font-mono text-[9px] uppercase tracking-[0.12em] text-soft">scripted simulation · clearly labeled · nothing sent</p>
          </Panel>
          <Panel title="Priority recommendations">
            <div className="space-y-2.5">
              {PRIORITIES.map((p, i) => (
                <div key={p.t} className="rounded-xl border border-line p-3">
                  <div className="mb-1 flex items-center gap-2">
                    <span className="font-mono text-[10px] text-gold">{i + 1}</span>
                    <span className="text-[12.5px] font-medium leading-snug text-ink">{p.t}</span>
                  </div>
                  <p className="text-[11.5px] leading-snug text-soft">{p.why}</p>
                </div>
              ))}
            </div>
          </Panel>
        </div>

        {/* console */}
        <div className="min-w-0 lg:col-span-2">
          <Panel title={`Console — ${r.t}`} right={<Badge tone="warn">sample output · simulated</Badge>}>
            {/* stage timeline */}
            <div className="mb-5 grid grid-cols-4 gap-2">
              {STAGES.map((s, i) => (
                <div key={s.k} className="text-center">
                  <div className={`mx-auto mb-1.5 h-1.5 w-full rounded-full transition-colors duration-300 ${i <= stageIdx ? "bg-brand" : "bg-tint"}`} aria-hidden />
                  <p className={`font-mono text-[9px] uppercase tracking-[0.1em] ${i <= stageIdx ? "text-brand" : "text-soft"}`}>{s.t}</p>
                </div>
              ))}
            </div>
            {stage === "idle" && (
              <Empty>
                <span className="mb-1 block font-serif text-[16px] italic text-ink">Console idle</span>
                Pick an executive request, run the simulated flow, and review the draft —
                the human approval gate is the point, not a formality.
              </Empty>
            )}
            {(stage === "gathering" || stage === "drafting") && (
              <div className="rounded-xl border border-dashed border-line p-6 text-center">
                <p className="animate-pulse font-mono text-[11px] uppercase tracking-[0.15em] text-soft motion-reduce:animate-none">
                  {stage === "gathering" ? `reading ${r.src.join(", ")}…` : "assembling draft…"}
                </p>
              </div>
            )}
            {(stage === "review" || stage === "done") && (
              <div>
                <div className="rounded-xl bg-tint/60 p-4">
                  <p className="mb-2 font-mono text-[9.5px] uppercase tracking-[0.15em] text-gold">
                    Sample {r.t.toLowerCase()} · simulated from fictional sources — not a real business document
                  </p>
                  {edited === null ? (
                    <p className="text-[13.5px] leading-relaxed text-ink/90">{r.out}</p>
                  ) : (
                    <textarea value={edited} onChange={(e) => setEdited(e.target.value)} rows={6} aria-label="Edit draft"
                      className="w-full resize-none rounded-lg border border-line bg-surface p-3 text-[13px] leading-relaxed text-ink outline-none focus:border-brand" />
                  )}
                </div>
                <div className="mt-3 flex flex-wrap items-center gap-2">
                  {stage === "review" ? (
                    <>
                      <button onClick={() => decide(true)} className="rounded-full bg-brand px-4 py-1.5 text-[12.5px] font-semibold text-bg hover:opacity-90">✓ Approve draft</button>
                      <button onClick={() => decide(false)} className="rounded-full border border-line px-4 py-1.5 text-[12.5px] text-soft hover:border-soft">Send back</button>
                      <button onClick={() => setEdited(edited === null ? r.out : null)} className="rounded-full border border-line px-4 py-1.5 text-[12.5px] text-soft hover:border-soft">
                        {edited === null ? "Edit locally" : "Stop editing"}
                      </button>
                    </>
                  ) : (
                    <Badge tone={approved ? "ok" : "muted"}>{approved ? "approved · logged locally — nothing was sent" : "returned for edits · logged locally"}</Badge>
                  )}
                  <button onClick={() => navigator.clipboard?.writeText(edited ?? r.out)} className="ml-auto rounded-full border border-line px-4 py-1.5 font-mono text-[11px] text-soft hover:border-soft">
                    copy sample
                  </button>
                </div>
              </div>
            )}
          </Panel>

          <Panel title="Action items — extracted from fictional meeting notes" className="mt-6">
            <div className="space-y-1.5">
              {ACTIONS.map((a) => (
                <div key={a.t} className="flex items-center gap-3 rounded-xl border border-line px-3.5 py-2.5">
                  <span aria-hidden className="text-brand">→</span>
                  <span className="min-w-0 flex-1 truncate text-[13px] text-ink">{a.t}</span>
                  <span className="font-mono text-[10px] text-soft">{a.who}</span>
                  <Badge tone="info">{a.due}</Badge>
                </div>
              ))}
            </div>
          </Panel>
        </div>

        {/* audit rail */}
        <div className="flex min-w-0 flex-col gap-6">
          <Panel title="Human review queue">
            {stage === "review" ? (
              <div className="rounded-xl border border-gold/40 bg-gold/10 p-3.5">
                <p className="text-[12.5px] font-medium text-ink">{r.t}</p>
                <p className="font-mono text-[10px] text-soft">waiting on your decision — left panel</p>
              </div>
            ) : (
              <Empty>Nothing waiting. Drafts land here until a human approves, edits or returns them.</Empty>
            )}
          </Panel>
          <Panel title="Audit trail" right={<Badge tone="muted">honest by design</Badge>}>
            {audit.length === 0 ? (
              <Empty>Every run logs its mode, sources and the human decision — the log starts with your first run.</Empty>
            ) : (
              <div className="max-h-72 space-y-1.5 overflow-y-auto pr-1">
                {audit.map((l, i) => (
                  <p key={i} className="rounded-lg border border-line px-3 py-2 font-mono text-[10px] leading-relaxed text-soft">{l}</p>
                ))}
              </div>
            )}
          </Panel>
        </div>
      </div>
    </DemoShell>
  );
}
