import type { CheckId, Status } from "../../types";
import type { ReviewResult } from "../../mock/copilot";
import { Button, Card, StatusPill, StepHeader } from "../ui";

interface Props {
  review: ReviewResult | null;
  firstScore: number | null;
  unverified: boolean;
  onViewInCode: (id: CheckId, status: Status) => void;
  onBackToSimulate: () => void;
  onNext: () => void;
}

export function Review({ review, firstScore, unverified, onViewInCode, onBackToSimulate, onNext }: Props) {
  if (!review) {
    return (
      <div className="animate-fade-in">
        <StepHeader eyebrow="Step 5 · Review" title="Payment-safety review" />
        <Card className="p-6 text-sm text-slate-300">Run the payment simulation first. The review scores what the simulation proved.</Card>
      </div>
    );
  }
  const { checks, score } = review;
  const color = score === 100 ? "text-emerald-300" : score >= 75 ? "text-amber-300" : "text-red-300";
  const stroke = score === 100 ? "stroke-emerald-400" : score >= 75 ? "stroke-amber-400" : "stroke-red-400";
  const open = checks.filter((c) => c.status !== "pass").length;
  return (
    <div className="animate-fade-in">
      <StepHeader eyebrow="Step 5 · Review" title="Payment-safety review">
        Your code scored against BILL's payment-safety checklist. Pass = 12.5 points, warning = 6, fail = 0.
      </StepHeader>

      <div className="mb-4 flex gap-4">
        <Card className="flex items-center gap-5 p-5">
          <div className="relative h-24 w-24">
            <svg viewBox="0 0 36 36" className="h-24 w-24 -rotate-90" aria-hidden>
              <circle cx="18" cy="18" r="15.9" fill="none" className="stroke-slate-800" strokeWidth="3" />
              <circle cx="18" cy="18" r="15.9" fill="none" className={`${stroke} transition-all duration-700`} strokeWidth="3" strokeLinecap="round" strokeDasharray={`${score} 100`} />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className={`text-2xl font-bold tabular-nums ${color}`}>{score}</span>
              <span className="text-[10px] text-slate-400">/ 100</span>
            </div>
          </div>
          <div>
            <p className="text-sm font-semibold text-slate-100">Readiness score</p>
            {firstScore !== null && firstScore !== score && (
              <p className="mt-0.5 text-sm text-slate-300">Up from <span className="tabular-nums">{firstScore}</span> before fixes</p>
            )}
            <p className="mt-0.5 text-sm text-slate-300">{open === 0 ? "Every check passes." : `${open} check${open > 1 ? "s" : ""} need attention.`}</p>
          </div>
        </Card>
        {unverified && (
          <Card className="flex flex-1 items-center justify-between gap-4 border-sky-500/30 bg-sky-500/5 p-5">
            <p className="text-sm text-sky-100">You've applied fixes that haven't been verified yet. Re-run the simulation to update the score.</p>
            <Button variant="secondary" onClick={onBackToSimulate}>Go to simulation</Button>
          </Card>
        )}
      </div>

      <Card className="divide-y divide-slate-800">
        {checks.map((c) => (
          <div key={c.id} className="flex items-center gap-4 px-5 py-3">
            <StatusPill status={c.status} />
            <div className="min-w-0 flex-1">
              <p className="text-sm font-medium text-slate-100">{c.label}</p>
              <p className="text-xs text-slate-300">
                {c.reason[c.status]}
                {c.scenarioId && <span className="text-slate-400"> · Scenario {c.scenarioId}</span>}
              </p>
            </div>
            <Button variant="ghost" className="shrink-0 px-1 text-xs" onClick={() => onViewInCode(c.id, c.status)}>View in code</Button>
          </div>
        ))}
      </Card>

      <div className="mt-5 flex justify-end">
        <Button onClick={onNext}>Continue to go live →</Button>
      </div>
    </div>
  );
}
