"use client";

import { useMemo, useState } from "react";
import DemoShell, { Panel, Badge, Empty } from "@/components/DemoShell";

const TEAM = [
  { n: "Maya Santos", role: "Operations lead", avail: "Available", load: 70 },
  { n: "Leo Tan", role: "Accounts", avail: "In meetings till 2pm", load: 85 },
  { n: "Priya Nair", role: "Marketing", avail: "Available", load: 45 },
  { n: "Carlos Reyes", role: "Support", avail: "On leave Friday", load: 60 },
];
const ST = ["To do", "Doing", "Review", "Done"] as const;
type S = (typeof ST)[number];
type T = { id: number; t: string; who: string; st: S; pr: "high" | "med" | "low"; due: string };

const INIT: T[] = [
  { id: 1, t: "Client review deck — Cedar & Co.", who: "Leo Tan", st: "Doing", pr: "high", due: "Thu" },
  { id: 2, t: "December newsletter draft", who: "Priya Nair", st: "Review", pr: "med", due: "Wed" },
  { id: 3, t: "Onboard Northgate to the portal", who: "Maya Santos", st: "Doing", pr: "high", due: "Fri" },
  { id: 4, t: "Update support macros", who: "Carlos Reyes", st: "To do", pr: "low", due: "Next wk" },
  { id: 5, t: "Vendor invoice reconciliation", who: "Maya Santos", st: "Done", pr: "med", due: "Done" },
  { id: 6, t: "Q1 campaign calendar", who: "Priya Nair", st: "To do", pr: "med", due: "Mon" },
];

const MILESTONES = [
  { t: "Portal migration", when: "Jan 15", dep: "Northgate onboarding", ok: true },
  { t: "Q1 planning offsite", when: "Jan 22", dep: "Venue confirmation", ok: false },
  { t: "New support tier launch", when: "Feb 01", dep: "Macro update + training", ok: true },
];

const RECRUIT = [
  { role: "Junior coordinator", stage: "Interviews — 2 scheduled" },
  { role: "Part-time bookkeeper", stage: "Screening — 5 applicants" },
];

export default function Page() {
  const [tasks, setTasks] = useState(INIT);
  const [who, setWho] = useState("All");
  const [report, setReport] = useState(false);
  const shown = useMemo(() => tasks.filter((t) => who === "All" || t.who === who), [tasks, who]);
  const next = (id: number) =>
    setTasks((ts) => ts.map((x) => (x.id === id ? { ...x, st: ST[Math.min(ST.indexOf(x.st) + 1, 3)] } : x)));
  const assign = () =>
    setTasks((ts) => [...ts, { id: Date.now(), t: "Sample task — prep client FAQ", who: "Carlos Reyes", st: "To do", pr: "med", due: "Fri" }]);

  return (
    <DemoShell title="Team Operations Hub" tag="Demo 03 · Harborline Group">
      <div className="grid items-start gap-6 lg:grid-cols-4">
        {/* roster + workload */}
        <div className="flex min-w-0 flex-col gap-6">
          <Panel title="Team roster">
            <div className="space-y-2.5">
              {TEAM.map((m) => (
                <button key={m.n} onClick={() => setWho(who === m.n ? "All" : m.n)} aria-pressed={who === m.n}
                  className={`flex w-full items-center gap-3 rounded-xl border p-3 text-left transition ${who === m.n ? "border-brand bg-tint/60" : "border-line hover:border-soft"}`}>
                  <span aria-hidden className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-tint font-serif text-[13px] italic text-brand">
                    {m.n.split(" ").map((x) => x[0]).join("")}
                  </span>
                  <span className="min-w-0">
                    <span className="block truncate text-[13px] font-semibold text-ink">{m.n}</span>
                    <span className="block truncate font-mono text-[10px] text-soft">{m.role} · {m.avail}</span>
                  </span>
                </button>
              ))}
            </div>
          </Panel>
          <Panel title="Workload">
            <div className="space-y-3">
              {TEAM.map((m) => (
                <div key={m.n}>
                  <div className="mb-1 flex justify-between font-mono text-[10.5px] text-soft">
                    <span>{m.n.split(" ")[0]}</span><span>{m.load}%</span>
                  </div>
                  <div className="h-2 rounded-full bg-tint">
                    <div className={`h-full rounded-full ${m.load > 80 ? "bg-gold" : "bg-brand"}`} style={{ width: `${m.load}%` }} aria-hidden />
                  </div>
                </div>
              ))}
            </div>
            <p className="mt-3 font-mono text-[9.5px] uppercase tracking-[0.12em] text-soft">Capacity planning view · synthetic — never a performance score</p>
          </Panel>
        </div>

        {/* board */}
        <div className="min-w-0 lg:col-span-2">
          <Panel title={`Task board${who !== "All" ? ` · ${who}` : ""}`}
            right={<button onClick={assign} className="rounded-full border border-line px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-soft hover:border-soft hover:text-ink">+ assign sample</button>}>
            <div className="grid grid-cols-2 gap-3">
              {ST.map((st) => (
                <div key={st} className="min-w-0 rounded-xl border border-line bg-bg/40 p-2.5">
                  <p className="mb-2 flex items-center justify-between px-1 font-mono text-[10px] uppercase tracking-[0.1em] text-soft">
                    {st}<Badge tone="info">{shown.filter((x) => x.st === st).length}</Badge>
                  </p>
                  <div className="space-y-2">
                    {shown.filter((x) => x.st === st).map((x) => (
                      <div key={x.id} className="rounded-lg border border-line bg-surface p-2.5">
                        <p className="mb-1 text-[12.5px] leading-snug text-ink">{x.t}</p>
                        <div className="flex items-center gap-1.5">
                          <Badge tone={x.pr === "high" ? "warn" : x.pr === "med" ? "info" : "muted"}>{x.pr}</Badge>
                          <span className="min-w-0 flex-1 truncate font-mono text-[9.5px] text-soft">{x.who.split(" ")[0]} · {x.due}</span>
                          {x.st !== "Done" && (
                            <button onClick={() => next(x.id)} aria-label={`Advance ${x.t}`} className="rounded-full border border-line px-2 py-0.5 font-mono text-[9.5px] text-soft hover:border-soft">→</button>
                          )}
                        </div>
                      </div>
                    ))}
                    {shown.filter((x) => x.st === st).length === 0 && <p className="py-2 text-center font-mono text-[9.5px] text-soft">—</p>}
                  </div>
                </div>
              ))}
            </div>
          </Panel>
        </div>

        {/* milestones + recruiting + report */}
        <div className="flex min-w-0 flex-col gap-6">
          <Panel title="Milestones">
            <div className="space-y-2.5">
              {MILESTONES.map((m) => (
                <div key={m.t} className="rounded-xl border border-line p-3">
                  <div className="mb-1 flex items-center justify-between gap-2">
                    <span className="text-[13px] font-medium text-ink">{m.t}</span>
                    <Badge tone={m.ok ? "ok" : "warn"}>{m.when}</Badge>
                  </div>
                  <p className="font-mono text-[10px] text-soft">depends on: {m.dep}</p>
                </div>
              ))}
            </div>
          </Panel>
          <Panel title="Recruitment">
            <div className="space-y-2">
              {RECRUIT.map((r) => (
                <div key={r.role} className="rounded-xl border border-line px-3.5 py-2.5">
                  <p className="text-[13px] font-medium text-ink">{r.role}</p>
                  <p className="font-mono text-[10px] text-soft">{r.stage}</p>
                </div>
              ))}
            </div>
          </Panel>
          <Panel title="Weekly status report" right={<Badge tone="info">sample</Badge>}>
            {!report ? (
              <Empty>
                Assembles the week from this board — done, doing, blocked.
                <button onClick={() => setReport(true)} className="mx-auto mt-3 block rounded-full bg-brand px-4 py-1.5 text-[12px] font-semibold text-bg hover:opacity-90">Preview report</button>
              </Empty>
            ) : (
              <div className="rounded-xl bg-tint/60 p-3.5 text-[12.5px] leading-relaxed text-ink/90">
                <p className="mb-1.5 font-mono text-[9.5px] uppercase tracking-[0.12em] text-gold">Sample · built from the demo board</p>
                <p><b>Done:</b> {tasks.filter((t) => t.st === "Done").length} · <b>In motion:</b> {tasks.filter((t) => t.st === "Doing" || t.st === "Review").length} · <b>Queued:</b> {tasks.filter((t) => t.st === "To do").length}</p>
                <p className="mt-1.5">Watch: Leo is at 85% load with the Cedar deck due Thursday — Priya has room if we need to shift the newsletter.</p>
                <button onClick={() => setReport(false)} className="mt-2.5 rounded-full border border-line px-3 py-1 font-mono text-[10px] text-soft hover:border-soft">close</button>
              </div>
            )}
          </Panel>
        </div>
      </div>
    </DemoShell>
  );
}
