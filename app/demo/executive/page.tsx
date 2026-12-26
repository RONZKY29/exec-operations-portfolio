"use client";

import { useState } from "react";
import DemoShell, { Panel, Badge, Empty } from "@/components/DemoShell";

type Task = { id: number; t: string; pr: "high" | "med" | "low"; done: boolean; due: string };

const MEETINGS = [
  { time: "09:00", t: "Leadership stand-up", who: "Dana, Maya, Leo", prep: ["Yesterday's blockers resolved?", "Confirm Q1 retreat date"] },
  { time: "11:30", t: "Harborline x Cedar & Co. partnership", who: "Dana, external", prep: ["Term sheet redlines attached", "Walk in with the two open questions"] },
  { time: "15:00", t: "Weekly client review", who: "Full accounts team", prep: ["Two accounts flagged amber — talking points ready", "Renewal list printed"] },
];

const APPROVALS_INIT = [
  { id: 1, t: "Q1 software renewals (3 vendors)", owner: "Maya Santos", due: "Thu", ctx: "Consolidated into one sheet; one vendor has a cheaper annual tier." },
  { id: 2, t: "New-hire onboarding checklist v2", owner: "Priya Nair", due: "Fri", ctx: "Adds the equipment step that was missed twice last quarter." },
  { id: 3, t: "Client gift budget — December", owner: "Leo Tan", due: "Mon", ctx: "Same budget as last year; list of 14 recipients attached." },
];

const TASKS_INIT: Task[] = [
  { id: 1, t: "Confirm venue options for Q1 retreat", pr: "high", done: false, due: "Today" },
  { id: 2, t: "Draft reply: Cedar & Co. follow-up", pr: "high", done: false, due: "Today" },
  { id: 3, t: "Chase two unsigned engagement letters", pr: "med", done: false, due: "Wed" },
  { id: 4, t: "Update investor one-pager figures", pr: "med", done: true, due: "Done" },
  { id: 5, t: "Book flights — March conference", pr: "low", done: false, due: "Next wk" },
];

const PR_TONE = { high: "warn", med: "info", low: "muted" } as const;

export default function Page() {
  const [tasks, setTasks] = useState(TASKS_INIT);
  const [approvals, setApprovals] = useState(APPROVALS_INIT.map((a) => ({ ...a, state: "pending" as "pending" | "approved" | "held" })));
  const [brief, setBrief] = useState(false);
  const [meeting, setMeeting] = useState(0);

  const addSample = () =>
    setTasks((t) => [...t, { id: Date.now(), t: "Sample task — review supplier quote", pr: "med", done: false, due: "Fri" }]);
  const cycle = (id: number) =>
    setTasks((ts) => ts.map((x) => (x.id === id ? { ...x, pr: x.pr === "high" ? "med" : x.pr === "med" ? "low" : "high" } : x)));

  return (
    <DemoShell title="Executive Command Center" tag="Demo 01 · Harborline Group">
      <div className="grid items-start gap-6 lg:grid-cols-5">
        {/* left column */}
        <div className="flex min-w-0 flex-col gap-6 lg:col-span-3">
          <Panel title="Today — Tuesday" right={<Badge tone="info">3 meetings · 2 high priorities</Badge>}>
            <div className="space-y-2">
              {MEETINGS.map((m, i) => (
                <button key={m.t} onClick={() => setMeeting(i)} aria-pressed={meeting === i}
                  className={`flex w-full items-center gap-4 rounded-xl border px-4 py-3 text-left transition ${meeting === i ? "border-brand bg-tint/60" : "border-line hover:border-soft"}`}>
                  <span className="font-mono text-[12px] text-gold">{m.time}</span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-[14px] font-medium text-ink">{m.t}</span>
                    <span className="block font-mono text-[10.5px] text-soft">{m.who}</span>
                  </span>
                  <span aria-hidden className="text-soft">›</span>
                </button>
              ))}
            </div>
            <div className="mt-4 rounded-xl bg-tint/60 p-4">
              <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.15em] text-soft">Meeting preparation · {MEETINGS[meeting].t}</p>
              <ul className="space-y-1.5">
                {MEETINGS[meeting].prep.map((p) => (
                  <li key={p} className="flex gap-2 text-[13px] leading-snug text-ink/90"><span aria-hidden className="text-brand">✓</span>{p}</li>
                ))}
              </ul>
            </div>
          </Panel>

          <Panel title="Top priorities" right={<button onClick={addSample} className="rounded-full border border-line px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-soft transition hover:border-soft hover:text-ink">+ add sample task</button>}>
            <div className="space-y-1.5">
              {tasks.map((x) => (
                <div key={x.id} className={`flex items-center gap-3 rounded-xl border border-line px-3.5 py-2.5 ${x.done ? "opacity-50" : ""}`}>
                  <input type="checkbox" checked={x.done} onChange={() => setTasks((ts) => ts.map((y) => (y.id === x.id ? { ...y, done: !y.done } : y)))}
                    aria-label={`Mark ${x.t} ${x.done ? "open" : "done"}`} className="h-4 w-4 accent-[rgb(var(--brand))]" />
                  <span className={`min-w-0 flex-1 truncate text-[13.5px] ${x.done ? "line-through" : "text-ink"}`}>{x.t}</span>
                  <button onClick={() => cycle(x.id)} aria-label={`Change priority of ${x.t}`}><Badge tone={PR_TONE[x.pr]}>{x.pr}</Badge></button>
                  <span className="w-16 text-right font-mono text-[10.5px] text-soft">{x.due}</span>
                </div>
              ))}
            </div>
          </Panel>
        </div>

        {/* right column */}
        <div className="flex min-w-0 flex-col gap-6 lg:col-span-2">
          <Panel title="Approvals queue" right={<Badge tone="warn">{approvals.filter((a) => a.state === "pending").length} waiting</Badge>}>
            <div className="space-y-2.5">
              {approvals.map((a) => (
                <div key={a.id} className="rounded-xl border border-line p-3.5">
                  <p className="mb-0.5 text-[13.5px] font-medium text-ink">{a.t}</p>
                  <p className="mb-2 font-mono text-[10.5px] text-soft">{a.owner} · due {a.due}</p>
                  <p className="mb-2.5 text-[12.5px] leading-snug text-soft">{a.ctx}</p>
                  {a.state === "pending" ? (
                    <div className="flex gap-2">
                      <button onClick={() => setApprovals((s) => s.map((x) => (x.id === a.id ? { ...x, state: "approved" } : x)))}
                        className="rounded-full bg-brand px-3.5 py-1 text-[11.5px] font-semibold text-bg hover:opacity-90">Approve</button>
                      <button onClick={() => setApprovals((s) => s.map((x) => (x.id === a.id ? { ...x, state: "held" } : x)))}
                        className="rounded-full border border-line px-3.5 py-1 text-[11.5px] text-soft hover:border-soft">Hold</button>
                    </div>
                  ) : (
                    <Badge tone={a.state === "approved" ? "ok" : "muted"}>{a.state} · local demo state</Badge>
                  )}
                </div>
              ))}
            </div>
          </Panel>

          <Panel title="Executive briefing" right={<Badge tone="info">sample output</Badge>}>
            {!brief ? (
              <Empty>
                One click assembles today&apos;s picture — meetings, priorities, blockers and the decisions waiting on you.
                <button onClick={() => setBrief(true)} className="mx-auto mt-3 block rounded-full bg-brand px-4 py-1.5 text-[12px] font-semibold text-bg hover:opacity-90">
                  Generate sample briefing
                </button>
              </Empty>
            ) : (
              <div className="rounded-xl bg-tint/60 p-4 text-[13px] leading-relaxed text-ink/90">
                <p className="mb-2 font-mono text-[9.5px] uppercase tracking-[0.15em] text-gold">Sample briefing · assembled from this demo&apos;s fictional data</p>
                <p className="mb-2"><b>Morning, Dana.</b> Three meetings today; the 11:30 with Cedar &amp; Co. is the one to prepare for — redlines are attached and two questions remain open.</p>
                <p className="mb-2"><b>Needs you:</b> {approvals.filter((a) => a.state === "pending").length} approvals waiting, oldest due Thursday. Two high-priority tasks are due today; both are drafted and ready for review.</p>
                <p><b>Watch:</b> two engagement letters are still unsigned — I&apos;ll chase them by Wednesday unless you&apos;d rather call.</p>
                <button onClick={() => setBrief(false)} className="mt-3 rounded-full border border-line px-3.5 py-1 font-mono text-[10px] uppercase tracking-wider text-soft hover:border-soft">reset</button>
              </div>
            )}
          </Panel>

          <Panel title="Week at a glance">
            <div className="space-y-2">
              {[["Projects on track", "4 of 5", "ok"], ["Open approvals", `${approvals.filter((a) => a.state === "pending").length}`, "warn"], ["Unresolved issues", "2", "info"], ["Deadlines this week", "6", "muted"]].map(([t, v, tone]) => (
                <div key={t} className="flex items-center justify-between rounded-xl border border-line px-3.5 py-2.5">
                  <span className="text-[13px] text-soft">{t}</span>
                  <Badge tone={tone as "ok"}>{v}</Badge>
                </div>
              ))}
            </div>
          </Panel>
        </div>
      </div>
    </DemoShell>
  );
}
