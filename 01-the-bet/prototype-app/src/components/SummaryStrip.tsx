interface Props {
  passed: number | null;
  firstPassed: number | null;
  score: number | null;
  firstScore: number | null;
  issues: number | null;
  /** Fixes built in from memory before testing. */
  prevented?: number;
  running: boolean;
}

function Metric({ label, value, before, tone, note }: { label: string; value: string; before?: string | null; tone?: string; note?: string }) {
  return (
    <div className="card-shadow min-w-0 flex-1 rounded-[16px] bg-white/80 px-4 py-3">
      <p className="truncate text-[12px] font-medium text-ink-4">{label}</p>
      <p className="mt-1 flex items-baseline gap-2 truncate">
        {before && <span className="text-[14px] text-ink-4 line-through decoration-ink-4/50">{before}</span>}
        {before && <span aria-hidden className="text-ink-4">→</span>}
        <span className={`text-[24px] font-semibold leading-none tracking-[-0.02em] tabular-nums ${tone ?? "text-ink"}`}>{value}</span>
        {note && <span className="truncate text-[12px] text-ink-4">{note}</span>}
      </p>
    </div>
  );
}

export function SummaryStrip({ passed, firstPassed, score, firstScore, issues, prevented = 0, running }: Props) {
  const toneFor = (v: number | null, good: number) => (v === null ? "text-ink-4" : v >= good ? "text-ok" : "text-caution");
  return (
    <section aria-label="Production readiness summary" aria-live="polite" className="flex gap-3">
      <Metric
        label="Scenarios passed"
        value={passed === null ? "—" : `${passed}/8`}
        before={firstPassed !== null && passed !== null && firstPassed !== passed && !running ? `${firstPassed}/8` : null}
        tone={toneFor(passed, 8)}
        note={running ? "running…" : undefined}
      />
      <Metric
        label="Readiness score"
        value={score === null ? "—" : String(score)}
        before={firstScore !== null && score !== null && firstScore !== score ? String(firstScore) : null}
        tone={toneFor(score, 100)}
        note={score !== null ? "/ 100" : undefined}
      />
      {prevented > 0 ? (
        <Metric label="Prevented by memory" value={String(prevented)} tone="text-indigo-apple" note="before testing" />
      ) : (
        <Metric label="Issues caught before launch" value={issues === null ? "—" : String(issues)} tone={issues ? "text-caution" : "text-ink-4"} />
      )}
      <div className="card-shadow min-w-0 flex-[1.3] rounded-[16px] bg-white/80 px-4 py-3">
        <p className="truncate text-[12px] font-medium text-ink-4">Time to live, no developer <span className="font-normal italic">(illustrative)</span></p>
        <div className="mt-1 flex items-baseline gap-3">
          <span className="text-[14px] text-ink-4 line-through decoration-ink-4/50" title="Typical, with a developer">3–4 weeks</span>
          <span aria-hidden className="text-ink-4">→</span>
          <span className="text-gradient whitespace-nowrap text-[22px] font-semibold leading-none tracking-[-0.02em]" title="With Copilot, no developer">Same day</span>
        </div>
      </div>
    </section>
  );
}
