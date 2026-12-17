import { useState } from "react";
import type { FixId, Platform, Scenario, Status } from "../../types";
import { OWNER, appName } from "../../mock/data";
import { FIX_MEMORY, SUGGEST_ONLY, pct } from "../../mock/memory";
import { Button, Card, Check, Chevron, StatusPill, StepHeader } from "../ui";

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
  /** Fixes used in an earlier integration. */
  remembered: ReadonlySet<FixId>;
  allPass: boolean;
  onRunAll: () => void;
  onApplyFix: (f: FixId) => void;
  onApplyAll: () => void;
  onNext: () => void;
}

export function Simulate(p: Props) {
  const [open, setOpen] = useState<Set<number>>(new Set([2]));
  const total = p.scenarios.length;
  const issues = p.scenarios.filter((s) => s.fixId && p.results[s.id] && p.results[s.id] !== "pass");
  const unfixed = issues.filter((s) => !p.fixes.has(s.fixId!));
  const proven = unfixed.filter((s) => !s.unsure);
  const suggested = unfixed.length - proven.length;
  const pendingVerify = p.scenarios.some((s) => s.fixId && p.fixes.has(s.fixId) && p.results[s.id] && p.results[s.id] !== "pass");
  const toggle = (id: number) => setOpen((o) => { const n = new Set(o); n.has(id) ? n.delete(id) : n.add(id); return n; });
  const fails = Object.values(p.results).filter((r) => r === "fail").length;
  const warns = Object.values(p.results).filter((r) => r === "warn").length;
  const progress = Object.keys(p.results).length;

  return (
    <div className="animate-fade-in">
      <StepHeader eyebrow="Step 5 · Test" title="Let's see what could go wrong">
        We try {total} common payment problems on test copies of your bills. Turn on a protection for anything that fails.
      </StepHeader>

      <div className="mb-4 flex items-center justify-between gap-4">
        <div className="min-w-0 flex-1">
          <p className="text-[14px] text-ink-2" aria-live="polite">
            {p.running
              ? `Running test ${Math.min(progress + 1, total)} of ${total}…`
              : !p.hasRun
                ? `Ready to run ${total} tests.`
                : p.allPass
                  ? `All ${total} tests pass.`
                  : `${fails + warns} thing${fails + warns === 1 ? "" : "s"} to fix. Open a row to see what happened.`}
          </p>
          {p.running && (
            <div className="mt-2 h-1 w-64 overflow-hidden rounded-full bg-black/[0.06]">
              <div className="h-full rounded-full bg-accent transition-all duration-300" style={{ width: `${(progress / total) * 100}%` }} />
            </div>
          )}
        </div>
        <div className="flex gap-2">
          {p.hasRun && !p.running && proven.length > 0 && (
            <Button variant="secondary" onClick={p.onApplyAll}>Turn on {proven.length} protection{proven.length === 1 ? "" : "s"}</Button>
          )}
          <Button variant={pendingVerify || !p.hasRun ? "primary" : "secondary"} onClick={p.onRunAll} disabled={p.running}>
            {p.hasRun ? "Test again" : "Run the tests"}
          </Button>
        </div>
      </div>

      {p.allPass && !p.running && (
        <div className="animate-pop mb-4 flex items-center gap-4 rounded-[18px] bg-gradient-to-r from-ok-fill/15 to-ok-fill/5 px-5 py-4">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-ok-fill text-white shadow-[0_4px_12px_rgb(52_199_89/0.4)]"><Check /></span>
          <div>
            <p className="text-[15px] font-semibold tracking-[-0.01em] text-ink">All {total} tests pass</p>
            <p className="text-[13px] text-ink-3">
              {p.preApplied.size > 0
                ? `${p.preApplied.size} protections were already on, because the Copilot remembered them from last time.`
                : `${p.fixes.size} problems fixed before any money moved. Next, ${OWNER} approves it.`}
            </p>
          </div>
        </div>
      )}

      {p.hasRun && !p.running && suggested > 0 && proven.length === 0 && (
        <p className="animate-fade-in mb-4 rounded-[14px] bg-caution-fill/10 px-5 py-3 text-[13.5px] text-ink-2">
          One problem needs your answer. Open the row marked “Needs your answer.”
        </p>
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
              {(idx === 0 || p.scenarios[idx - 1].origin !== s.origin) && (
                <p className="border-b border-hairline bg-black/[0.02] px-6 py-2 text-[12px] text-ink-3">
                  {s.origin === "required"
                    ? <><span className="font-semibold text-ink-2">Required.</span> Nobody can skip these, including the Copilot.</>
                    : <><span className="font-semibold text-ink-2">Added by the Copilot</span> because of what it saw in your bills.</>}
                </p>
              )}
              <button
                type="button"
                disabled={!expandable}
                aria-expanded={expandable ? isOpen : undefined}
                onClick={() => toggle(s.id)}
                className={`flex w-full items-center gap-4 px-6 py-3.5 text-left transition-colors ${expandable ? "hover:bg-black/[0.025]" : "cursor-default"} ${isRunning ? "bg-accent/[0.04]" : ""}`}
              >
                <span className="w-5 text-right text-[12px] tabular-nums text-ink-4">{s.id}</span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[14px] font-medium tracking-[-0.01em] text-ink">{s.title}</span>
                  <span className="block text-[11.5px] text-ink-4">{s.failureType}</span>
                </span>
                {expandable && !fixed && s.unsure && <span className="rounded-full bg-caution-fill/15 px-2.5 py-0.5 text-[11.5px] font-medium text-caution">Needs your answer</span>}
                {s.fixId && p.preApplied.has(s.fixId) && r === "pass" && (
                  <span className="rounded-full bg-indigo-apple/10 px-2.5 py-0.5 text-[11.5px] font-medium text-indigo-apple">Already on</span>
                )}
                <StatusPill status={pill} />
                <Chevron className={`h-3.5 w-3.5 text-ink-4 transition-transform duration-200 ${isOpen ? "rotate-90" : ""} ${expandable ? "" : "invisible"}`} />
              </button>
              {isOpen && (
                <div className="animate-fade-in space-y-4 px-6 pb-5 pl-[60px]">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.06em] text-ink-4">What happened</p>
                    <p className="mt-1 text-[14px] leading-relaxed text-ink-2">{s.explanation}</p>
                  </div>
                  {s.unsure && !fixed ? (
                    <Suggested
                      s={s}
                      again={p.remembered.has(s.fixId!) && SUGGEST_ONLY.has(s.fixId!)}
                      app={appName(p.platform)}
                      onApply={() => p.onApplyFix(s.fixId!)}
                    />
                  ) : (
                  <div className="flex items-start justify-between gap-4 rounded-[14px] bg-black/[0.03] p-4">
                    <div>
                      <p className="flex flex-wrap items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.06em] text-ink-4">
                        Protection
                        {s.proof && <span className="inline-flex items-center gap-1 rounded-full bg-ok-fill/12 px-2 py-0.5 text-[11px] normal-case tracking-normal text-ok"><Check className="h-3 w-3" />Tried and passed · {s.proof}</span>}
                      </p>
                      <p className="mt-1 text-[14px] text-ink">{s.fixLabel}</p>
                      <p className="mt-1.5 text-[12px] text-ink-4">
                        {pct(FIX_MEMORY[s.fixId!].networkRate)} of businesses needed this too (sample number). {fixed ? (s.unsure ? "The Copilot will ask again next time, because each app is different." : "Remembered, so it's on from the start next time.") : "The Copilot tried it on your test bills, and the problem was caught."}
                      </p>
                    </div>
                    {fixed ? (
                      <span className="shrink-0 rounded-full bg-indigo-apple/10 px-3 py-1 text-[12px] font-medium text-indigo-apple">On · test again to confirm</span>
                    ) : (
                      <Button className="shrink-0" onClick={() => p.onApplyFix(s.fixId!)}>Turn it on</Button>
                    )}
                  </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </Card>

      <div className="mt-7 flex items-center justify-between">
        <p className="text-[12.5px] text-ink-4">Demo with made-up vendors. No real money moves.</p>
        <Button onClick={p.onNext} disabled={!p.hasRun || p.running} className="px-5 py-2.5 text-[14px]">Continue to review</Button>
      </div>
    </div>
  );
}

/** Uncertain tier: says what it can't confirm and asks one question. Nothing is turned on until the user answers. */
function Suggested({ s, again, app, onApply }: { s: Scenario; again: boolean; app: string; onApply: () => void }) {
  const [pick, setPick] = useState<number | null>(null);
  const u = s.unsure!;
  const picked = pick === null ? null : u.options[pick];
  return (
    <div className="rounded-[14px] bg-caution-fill/[0.08] p-4">
      <p className="text-[12px] font-semibold text-caution">The Copilot isn't sure</p>
      <p className="mt-1 text-[14px] leading-snug text-ink-2">{u.because}{again && ` You answered this last time, but ${app} may work differently.`}</p>
      <fieldset className="mt-4">
        <legend className="text-[14px] font-semibold text-ink">{u.question}</legend>
        <div className="mt-2 flex flex-wrap gap-2">
          {u.options.map((o, i) => (
            <label key={o.label} className={`flex cursor-pointer items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-[13px] font-medium ${pick === i ? "text-accent shadow-[0_0_0_2px_rgb(0_113_227/0.6)]" : "text-ink-2 shadow-[0_0_0_1px_rgb(0_0_0/0.1)]"}`}>
              <input type="radio" name={`q-${s.id}`} checked={pick === i} onChange={() => setPick(i)} className="accent-[#0071e3]" />
              {o.label}
            </label>
          ))}
        </div>
      </fieldset>
      {picked && <p role="status" className={`animate-fade-in mt-3 text-[13px] ${picked.safe ? "text-ink-2" : "text-caution"}`}>{picked.result}{picked.safe && "."}</p>}
      <Button className="mt-4" disabled={!picked?.safe} onClick={onApply}>Use this amount</Button>
    </div>
  );
}
