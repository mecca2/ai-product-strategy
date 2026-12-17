interface Props {
  total: number;
  passed: number | null;
  firstPassed: number | null;
  score: number | null;
  firstScore: number | null;
  issues: number | null;
  /** Fixes built in from memory before testing. */
  prevented?: number;
  running: boolean;
}

function Metric({ label, value, before, tone, note, grow = "flex-[1.1]" }: { label: string; value: string; before?: string | null; tone?: string; note?: string; grow?: string }) {
  return (
    <div className={`card-shadow min-w-0 ${grow} rounded-[16px] bg-white/80 px-3 py-3 2xl:px-4`}>
      <p className="truncate text-[12px] font-medium text-ink-4">{label}</p>
      <p className="mt-1 flex items-baseline gap-1.5 truncate">
        {before && <span className="text-[14px] text-ink-4 line-through decoration-ink-4/50">{before}</span>}
        {before && <span aria-hidden className="text-ink-4">→</span>}
        <span className={`text-[20px] font-semibold leading-none 2xl:text-[24px] tracking-[-0.02em] tabular-nums ${tone ?? "text-ink"}`}>{value}</span>
        {note && <span className="truncate text-[12px] text-ink-4">{note}</span>}
      </p>
    </div>
  );
}

export function SummaryStrip({ total, passed, firstPassed, score, firstScore, issues, prevented = 0, running }: Props) {
  const toneFor = (v: number | null, good: number) => (v === null ? "text-ink-4" : v >= good ? "text-ok" : "text-caution");
  return (
    <section aria-label="Production readiness summary" aria-live="polite" className="flex gap-3">
      <Metric
        label="Tests passed"
        value={passed === null ? "—" : `${passed}/${total}`}
        before={firstPassed !== null && passed !== null && firstPassed !== passed && !running ? `${firstPassed}/${total}` : null}
        tone={toneFor(passed, total)}
        note={running ? "running…" : undefined}
      />
      <Metric
        label="Safety score"
        value={score === null ? "—" : String(score)}
        before={firstScore !== null && score !== null && firstScore !== score ? String(firstScore) : null}
        tone={toneFor(score, 100)}
      />
      {prevented > 0 ? (
        <Metric grow="flex-[0.8]" label="Already on" value={String(prevented)} tone="text-indigo-apple" />
      ) : (
        <Metric grow="flex-[0.8]" label="Problems" value={issues === null ? "—" : String(issues)} tone={issues ? "text-caution" : "text-ink-4"} />
      )}
      <div className="card-shadow min-w-0 flex-[1.75] rounded-[16px] bg-white/80 px-3 py-3 2xl:px-4">
        <p className="truncate text-[12px] font-medium text-ink-4">Time to set up <span className="font-normal italic">(illustrative)</span></p>
        <div className="mt-1 flex items-baseline gap-1.5">
          <span className="whitespace-nowrap text-[14px] text-ink-4 line-through decoration-ink-4/50" title="Typical, with a developer">Weeks</span>
          <span aria-hidden className="text-ink-4">→</span>
          <span className="text-gradient whitespace-nowrap text-[20px] font-semibold leading-none tracking-[-0.02em]" title="With the Copilot. Depends on how fast the owner approves.">Same day</span>
        </div>
      </div>
    </section>
  );
}
