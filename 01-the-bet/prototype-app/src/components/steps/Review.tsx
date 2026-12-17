import type { ReviewResult } from "../../mock/copilot";
import { Button, Card, StatusPill, StepHeader } from "../ui";

interface Props {
  review: ReviewResult | null;
  firstScore: number | null;
  unverified: boolean;
  onOpenPlan: () => void;
  onBackToSimulate: () => void;
  onNext: () => void;
}

export function Review({ review, firstScore, unverified, onOpenPlan, onBackToSimulate, onNext }: Props) {
  if (!review) {
    return (
      <div className="animate-fade-in">
        <StepHeader eyebrow="Step 6 · Review" title="Ready to ask for approval?" />
        <Card className="p-8 text-[15px] text-ink-3">Run the tests first. This page scores the results.</Card>
      </div>
    );
  }
  const { checks, score } = review;
  const color = score === 100 ? "text-ok" : score >= 75 ? "text-caution" : "text-danger";
  const ring = score === 100 ? "#34c759" : score >= 75 ? "#ff9f0a" : "#ff3b30";
  const open = checks.filter((c) => c.status !== "pass").length;
  return (
    <div className="animate-fade-in">
      <StepHeader eyebrow="Step 6 · Review" title="Ready to ask for approval?">
        Nine safety checks, based on your test results. The results decide the score, not the Copilot.
      </StepHeader>

      <div className="mb-5 flex gap-4">
        <Card className="flex items-center gap-6 p-6">
          <div className="relative h-28 w-28">
            <svg viewBox="0 0 36 36" className="h-28 w-28 -rotate-90" aria-hidden>
              <circle cx="18" cy="18" r="15.9" fill="none" stroke="rgb(0 0 0 / 0.06)" strokeWidth="3.2" />
              <circle
                cx="18" cy="18" r="15.9" fill="none" stroke={ring} strokeWidth="3.2" strokeLinecap="round"
                strokeDasharray={`${score} 100`} className="transition-all duration-1000 ease-out"
                style={{ filter: `drop-shadow(0 0 3px ${ring}66)` }}
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className={`text-[32px] font-semibold leading-none tracking-[-0.03em] tabular-nums ${color}`}>{score}</span>
              <span className="mt-0.5 text-[11px] text-ink-4">of 100</span>
            </div>
          </div>
          <div>
            <p className="text-[17px] font-semibold tracking-[-0.015em] text-ink">Safety score</p>
            {firstScore !== null && firstScore !== score && (
              <p className="mt-0.5 text-[14px] text-ink-3">Up from <span className="tabular-nums">{firstScore}</span> at first</p>
            )}
            <p className="mt-0.5 text-[14px] text-ink-3">{open === 0 ? "Every check passes." : `${open} check${open > 1 ? "s" : ""} need attention.`}</p>
          </div>
        </Card>
        {unverified && (
          <div className="flex flex-1 items-center justify-between gap-4 rounded-[20px] bg-indigo-apple/[0.08] p-6">
            <p className="text-[14px] text-ink-2">You've turned on protections since the last test. Test again to update the score.</p>
            <Button variant="secondary" onClick={onBackToSimulate}>Go to tests</Button>
          </div>
        )}
      </div>

      <Card className="overflow-hidden">
        {checks.map((c, i) => (
          <div key={c.id} className={`flex items-center gap-4 px-6 py-3.5 ${i ? "border-t border-hairline" : ""}`}>
            <StatusPill status={c.status} />
            <div className="min-w-0 flex-1">
              <p className="text-[14px] font-medium tracking-[-0.01em] text-ink">{c.label}</p>
              <p className="text-[12.5px] text-ink-3">
                {c.reason[c.status]}
                {c.scenarioId && <span className="text-ink-4"> · Test {c.scenarioId}</span>}
              </p>
            </div>
            {c.status !== "pass" && <Button variant="ghost" className="shrink-0 px-3 py-1 text-[12.5px]" onClick={onBackToSimulate}>Fix it</Button>}
          </div>
        ))}
      </Card>

      <div className="mt-7 flex items-center justify-end gap-2">
        <Button variant="secondary" onClick={onOpenPlan} className="px-5 py-2.5 text-[14px]">View launch summary</Button>
        <Button onClick={onNext} className="px-5 py-2.5 text-[14px]">Continue to go live</Button>
      </div>
    </div>
  );
}
