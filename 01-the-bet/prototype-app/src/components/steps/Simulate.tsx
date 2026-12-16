import { useState } from "react";
import type { DiffLine, FixId, Platform, Scenario, Status } from "../../types";
import { FIX_MEMORY, pct } from "../../mock/memory";
import { Button, Card, Check, Chevron, CodeWindow, StatusPill, StepHeader } from "../ui";

interface Props {
  platform: Platform;
  scenarios: Scenario[];
  results: Record<number, Status>;
  runningId: number | null;
  running: boolean;
  hasRun: boolean;
  fixes: ReadonlySet<FixId>;
  /** Fixes the Copilot built in from memory before testing. */
  preApplied: ReadonlySet<FixId>;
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
  const progress = Object.keys(p.results).length;

  return (
    <div className="animate-fade-in">
      <StepHeader eyebrow="Step 5 · Test" title="Testing before anything goes live">
        The Copilot set everything up in a test environment for {p.platform} and is running it through 8 real-world payment problems, so you find out what could go wrong before your vendors do.
      </StepHeader>

      <div className="mb-4 flex items-center justify-between gap-4">
        <div className="min-w-0 flex-1">
          <p className="text-[14px] text-ink-2" aria-live="polite">
            {p.running
              ? `Running scenario ${Math.min(progress + 1, 8)} of 8…`
              : !p.hasRun
                ? "Ready to run 8 scenarios."
                : p.allPass
                  ? "All 8 scenarios pass."
                  : `${fails} failure${fails === 1 ? "" : "s"} and ${warns} warning${warns === 1 ? "" : "s"}. Open a row to see what went wrong.`}
          </p>
          {p.running && (
            <div className="mt-2 h-1 w-64 overflow-hidden rounded-full bg-black/[0.06]">
              <div className="h-full rounded-full bg-accent transition-all duration-300" style={{ width: `${(progress / 8) * 100}%` }} />
            </div>
          )}
        </div>
        <div className="flex gap-2">
          {p.hasRun && !p.running && unfixed.length > 0 && (
            <Button variant="secondary" onClick={p.onApplyAll}>Fix all ({unfixed.length})</Button>
          )}
          <Button variant={pendingVerify || !p.hasRun ? "primary" : "secondary"} onClick={p.onRunAll} disabled={p.running}>
            {p.hasRun ? "Re-run" : "Run all"}
          </Button>
        </div>
      </div>

      {p.allPass && !p.running && (
        <div className="animate-pop mb-4 flex items-center gap-4 rounded-[18px] bg-gradient-to-r from-ok-fill/15 to-ok-fill/5 px-5 py-4">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-ok-fill text-white shadow-[0_4px_12px_rgb(52_199_89/0.4)]"><Check /></span>
          <div>
            <p className="text-[15px] font-semibold tracking-[-0.01em] text-ink">All 8 scenarios pass</p>
            <p className="text-[13px] text-ink-3">
              {p.preApplied.size > 0
                ? `Passed first time. ${p.preApplied.size} problems that failed in your last integration never came up, because the Copilot remembered the fixes.`
                : "4 payment issues fixed before launch. No vendor paid twice, no bill marked paid by mistake. The Copilot saved each fix to memory."}
            </p>
          </div>
        </div>
      )}

      <Card className="overflow-hidden">
        {p.scenarios.map((s, idx) => {
          const r = p.results[s.id];
          const isRunning = p.runningId === s.id;
          const fixed = !!s.fixId && p.fixes.has(s.fixId);
          const expandable = !!s.fixId && !!r && r !== "pass" && !p.running;
          const isOpen = expandable && open.has(s.id);
          const pill = isRunning ? "running" : !r ? "pending" : r !== "pass" && fixed ? "fixed" : r;
          return (
            <div key={s.id} className={idx ? "border-t border-hairline" : ""}>
              <button
                type="button"
                disabled={!expandable}
                aria-expanded={expandable ? isOpen : undefined}
                onClick={() => toggle(s.id)}
                className={`flex w-full items-center gap-4 px-6 py-3.5 text-left transition-colors ${expandable ? "hover:bg-black/[0.025]" : "cursor-default"} ${isRunning ? "bg-accent/[0.04]" : ""}`}
              >
                <span className="w-5 text-right text-[12px] tabular-nums text-ink-4">{s.id}</span>
                <span className="flex-1 text-[14px] font-medium tracking-[-0.01em] text-ink">{s.title}</span>
                {s.fixId && p.preApplied.has(s.fixId) && r === "pass" && (
                  <span className="rounded-full bg-indigo-apple/10 px-2.5 py-0.5 text-[11.5px] font-medium text-indigo-apple">Fixed from memory</span>
                )}
                <StatusPill status={pill} />
                <Chevron className={`h-3.5 w-3.5 text-ink-4 transition-transform duration-200 ${isOpen ? "rotate-90" : ""} ${expandable ? "" : "invisible"}`} />
              </button>
              {isOpen && (
                <div className="animate-fade-in space-y-4 px-6 pb-5 pl-[60px]">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.06em] text-ink-4">What went wrong</p>
                    <p className="mt-1 text-[14px] leading-relaxed text-ink-2">{s.explanation}</p>
                  </div>
                  <div className="flex items-start justify-between gap-4 rounded-[14px] bg-black/[0.03] p-4">
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-[0.06em] text-ink-4">Fix</p>
                      <p className="mt-1 text-[14px] text-ink">{s.fixLabel}</p>
                      <p className="mt-1.5 text-[12px] text-ink-4">
                        {pct(FIX_MEMORY[s.fixId!].networkRate)} of integrations on the platform needed this fix. {fixed ? "Saved to memory, so your next build includes it from the start." : "Fixing it here also teaches the Copilot for next time."}
                      </p>
                    </div>
                    {fixed ? (
                      <span className="shrink-0 rounded-full bg-indigo-apple/10 px-3 py-1 text-[12px] font-medium text-indigo-apple">Fixed · re-run to confirm</span>
                    ) : (
                      <Button className="shrink-0" onClick={() => p.onApplyFix(s.fixId!)}>Fix it</Button>
                    )}
                  </div>
                  {fixed && p.diffs[s.fixId!] && (
                    <details className="group">
                      <summary className="cursor-pointer list-none text-[12.5px] font-medium text-accent hover:underline">
                        <span className="group-open:hidden">Show the code change (for IT)</span>
                        <span className="hidden group-open:inline">Hide the code change</span>
                      </summary>
                      <div className="mt-3"><Diff lines={p.diffs[s.fixId!]!} /></div>
                    </details>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </Card>

      <div className="mt-7 flex items-center justify-between">
        <p className="text-[12.5px] text-ink-4">Tested in a test environment with fictional vendors. No real money moves.</p>
        <Button onClick={p.onNext} disabled={!p.hasRun || p.running} className="px-5 py-2.5 text-[14px]">Continue to review</Button>
      </div>
    </div>
  );
}

function Diff({ lines }: { lines: DiffLine[] }) {
  return (
    <CodeWindow title="diff" className="animate-fade-in">
      <div className="scroll-dark overflow-x-auto py-2 font-mono text-[12px] leading-[1.65]">
        <pre className="min-w-max">
          {lines.map((l, i) =>
            l.kind === "file" ? (
              <div key={i} className={`px-4 pb-1 text-[11.5px] font-semibold text-white/60 ${i ? "mt-2 border-t border-white/[0.06] pt-2" : ""}`}>{l.text}</div>
            ) : l.kind === "gap" ? (
              <div key={i} className="px-3 text-white/25">⋯</div>
            ) : (
              <div key={i} className={`flex pr-4 ${l.kind === "add" ? "bg-[#30d158]/15 text-[#a6f0b8]" : "text-white/50"}`}>
                <span className="w-10 shrink-0 select-none pr-2 text-right text-white/25">{l.lineNo}</span>
                <span className="w-4 shrink-0 select-none">{l.kind === "add" ? "+" : " "}</span>
                <code className="whitespace-pre">{l.text || " "}</code>
              </div>
            ),
          )}
        </pre>
      </div>
    </CodeWindow>
  );
}
