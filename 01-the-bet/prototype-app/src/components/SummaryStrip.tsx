interface Props {
  passed: number | null;
  firstPassed: number | null;
  score: number | null;
  firstScore: number | null;
  issues: number | null;
  running: boolean;
}

function Metric({ label, value, before, tone, note }: { label: string; value: string; before?: string | null; tone?: string; note?: string }) {
  return (
    <div className="min-w-0 flex-1 rounded-lg border border-slate-800 bg-slate-900 px-4 py-2.5">
      <p className="text-xs text-slate-400">{label}</p>
      <p className="mt-0.5 flex items-baseline gap-2 truncate">
        {before && <span className="text-sm text-slate-400 line-through decoration-slate-600">{before}</span>}
        {before && <span aria-hidden className="text-slate-500">→</span>}
        <span className={`text-lg font-semibold tabular-nums ${tone ?? "text-slate-50"}`}>{value}</span>
        {note && <span className="truncate text-xs text-slate-400">{note}</span>}
      </p>
    </div>
  );
}

export function SummaryStrip({ passed, firstPassed, score, firstScore, issues, running }: Props) {
  const toneFor = (v: number | null, good: number) => (v === null ? "text-slate-400" : v >= good ? "text-emerald-300" : "text-amber-300");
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
      <Metric label="Issues caught before launch" value={issues === null ? "—" : String(issues)} tone={issues ? "text-amber-300" : "text-slate-400"} />
      <div className="min-w-0 flex-[1.3] rounded-lg border border-slate-800 bg-slate-900 px-4 py-2.5">
        <p className="truncate text-xs text-slate-400">Time to production <span className="italic">(illustrative estimate)</span></p>
        <p className="mt-0.5 text-xs leading-snug text-slate-300">Typical: 3–4 weeks</p>
        <p className="text-xs font-semibold leading-snug text-emerald-300">With Copilot: ~3 days</p>
      </div>
    </section>
  );
}
