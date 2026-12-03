import { useState } from "react";
import type { DiffLine, FixId, Scenario, Status } from "../../types";
import { Button, Card, Check, StatusPill, StepHeader } from "../ui";

interface Props {
  scenarios: Scenario[];
  results: Record<number, Status>;
  runningId: number | null;
  running: boolean;
  hasRun: boolean;
  fixes: ReadonlySet<FixId>;
  diffs: Partial<Record<FixId, DiffLine[]>>;
  allPass: boolean;
  onRunAll: () => void;
  onApplyFix: (f: FixId) => void;
  onApplyAll: () => void;
  onNext: () => void;
}

export function Simulate(p: Props) {
  const [open, setOpen] = useState<Set<number>>(new Set([2]));
  const issues = p.scenarios.filter((s) => s.fixId && p.results[s.id] && p.results[s.id] !== "pass");
  const unfixed = issues.filter((s) => !p.fixes.has(s.fixId!));
  const pendingVerify = p.scenarios.some((s) => s.fixId && p.fixes.has(s.fixId) && p.results[s.id] && p.results[s.id] !== "pass");
  const toggle = (id: number) => setOpen((o) => { const n = new Set(o); n.has(id) ? n.delete(id) : n.add(id); return n; });
  const fails = Object.values(p.results).filter((r) => r === "fail").length;
  const warns = Object.values(p.results).filter((r) => r === "warn").length;

  return (
    <div className="animate-fade-in">
      <StepHeader eyebrow="Step 4 · Simulate" title="Payment failure simulation">
        The Copilot generated 8 scenarios for this integration from real-world payment failures, and runs your code through each one in the sandbox.
      </StepHeader>

      <div className="mb-3 flex items-center justify-between">
        <p className="text-sm text-slate-300" aria-live="polite">
          {p.running
            ? "Running scenarios…"
            : !p.hasRun
              ? "Ready to run 8 scenarios."
              : p.allPass
                ? "All 8 scenarios pass."
                : `${fails} failure${fails === 1 ? "" : "s"} and ${warns} warning${warns === 1 ? "" : "s"}. Expand a row to see what broke.`}
        </p>
        <div className="flex gap-2">
          {p.hasRun && !p.running && unfixed.length > 0 && (
            <Button variant="secondary" onClick={p.onApplyAll}>Apply all fixes ({unfixed.length})</Button>
          )}
          <Button variant={pendingVerify || !p.hasRun ? "primary" : "secondary"} onClick={p.onRunAll} disabled={p.running}>
            {p.hasRun ? "Re-run" : "Run all"}
          </Button>
        </div>
      </div>

      {p.allPass && !p.running && (
        <div className="animate-pop mb-3 flex items-center gap-3 rounded-lg bg-emerald-500/10 px-4 py-3 ring-1 ring-emerald-500/30">
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-emerald-500 text-slate-950"><Check /></span>
          <div>
            <p className="text-sm font-semibold text-emerald-200">All 8 scenarios pass</p>
            <p className="text-xs text-emerald-100/80">4 payment issues fixed before launch. No vendor paid twice, no bill marked paid by mistake.</p>
          </div>
        </div>
      )}

      <Card className="divide-y divide-slate-800">
        {p.scenarios.map((s) => {
          const r = p.results[s.id];
          const isRunning = p.runningId === s.id;
          const fixed = !!s.fixId && p.fixes.has(s.fixId);
          const expandable = !!s.fixId && !!r && r !== "pass" && !p.running;
          const isOpen = expandable && open.has(s.id);
          const pill = isRunning ? "running" : !r ? "pending" : r !== "pass" && fixed ? "fixed" : r;
          return (
            <div key={s.id}>
              <button
                type="button"
                disabled={!expandable}
                aria-expanded={expandable ? isOpen : undefined}
                onClick={() => toggle(s.id)}
                className={`flex w-full items-center gap-4 px-5 py-3 text-left ${expandable ? "hover:bg-slate-800/40" : "cursor-default"} ${isRunning ? "bg-indigo-500/5" : ""}`}
              >
                <span className="w-5 text-right text-xs tabular-nums text-slate-400">{s.id}</span>
                <span className="flex-1 text-sm text-slate-100">{s.title}</span>
                <StatusPill status={pill} />
                <span aria-hidden className={`w-3 text-slate-400 transition-transform ${isOpen ? "rotate-90" : ""} ${expandable ? "" : "invisible"}`}>›</span>
              </button>
              {isOpen && (
                <div className="animate-fade-in space-y-3 px-5 pb-4 pl-14">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">What broke</p>
                    <p className="mt-1 text-sm leading-relaxed text-slate-200">{s.explanation}</p>
                  </div>
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">Fix</p>
                      <p className="mt-1 text-sm text-slate-200">{s.fixLabel}</p>
                    </div>
                    {fixed ? (
                      <span className="shrink-0 text-xs font-medium text-sky-200">Applied · re-run to verify</span>
                    ) : (
                      <Button className="shrink-0" onClick={() => p.onApplyFix(s.fixId!)}>Apply fix</Button>
                    )}
                  </div>
                  {fixed && p.diffs[s.fixId!] && <Diff lines={p.diffs[s.fixId!]!} />}
                </div>
              )}
            </div>
          );
        })}
      </Card>

      <div className="mt-5 flex items-center justify-between">
        <p className="text-xs text-slate-400">Simulated in the sandbox with fictional vendors. No real money moves.</p>
        <Button onClick={p.onNext} disabled={!p.hasRun || p.running}>Continue to review →</Button>
      </div>
    </div>
  );
}

function Diff({ lines }: { lines: DiffLine[] }) {
  return (
    <div className="animate-fade-in overflow-x-auto rounded-lg border border-slate-800 bg-slate-950 py-2 font-mono text-[12px] leading-[1.6]">
      <pre className="min-w-max">
        {lines.map((l, i) =>
          l.kind === "gap" ? (
            <div key={i} className="px-3 text-slate-500">⋯</div>
          ) : (
            <div key={i} className={`flex pr-4 ${l.kind === "add" ? "bg-emerald-500/15 text-emerald-200" : "text-slate-400"}`}>
              <span className="w-10 shrink-0 select-none pr-2 text-right text-slate-500">{l.lineNo}</span>
              <span className="w-4 shrink-0 select-none">{l.kind === "add" ? "+" : " "}</span>
              <code className="whitespace-pre">{l.text || " "}</code>
            </div>
          ),
        )}
      </pre>
    </div>
  );
}
