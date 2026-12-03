import type { PlanStep, Setup } from "../../types";
import { SANDBOX_BILLS, formatDay, money } from "../../mock/data";
import { nextFriday } from "../../mock/dates";
import { Button, Card, MovesMoneyTag, ReadOnlyTag, StepHeader } from "../ui";

interface Props {
  setup: Setup;
  thinking: string[];
  shown: number;
  steps: PlanStep[] | null;
  onNext: () => void;
}

export function Plan({ setup, thinking, shown, steps, onNext }: Props) {
  const total = SANDBOX_BILLS.reduce((s, b) => s + b.amount, 0);
  return (
    <div className="animate-fade-in">
      <StepHeader eyebrow="Step 2 · Plan" title={`Plan: ${setup.workflow} with ${setup.system}`}>
        “{setup.goal}”
      </StepHeader>

      <Card className="mb-4 p-4">
        <ul className="space-y-1.5 font-mono text-[13px]" aria-live="polite">
          {thinking.slice(0, shown).map((line, i) => {
            const done = i < shown - 1 || !!steps;
            return (
              <li key={line} className="animate-fade-in flex items-center gap-2 text-slate-300">
                <span className={done ? "text-emerald-400" : "animate-pulse text-indigo-300"}>{done ? "✓" : "●"}</span>
                {line}
              </li>
            );
          })}
        </ul>
      </Card>

      {steps && (
        <div className="animate-fade-in">
          <Card className="divide-y divide-slate-800">
            {steps.map((s, i) => (
              <div key={s.title} className={`flex items-start gap-4 px-5 py-3.5 ${s.movesMoney ? "bg-amber-500/[0.06]" : ""}`}>
                <span className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-semibold ${s.movesMoney ? "bg-amber-500/20 text-amber-200" : "bg-slate-800 text-slate-300"}`}>{i + 1}</span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <p className="font-medium text-slate-100">{s.title}</p>
                    {s.movesMoney ? <MovesMoneyTag /> : <ReadOnlyTag />}
                  </div>
                  <p className="mt-0.5 text-sm text-slate-300">{s.description}</p>
                  <p className="mt-1 font-mono text-xs text-slate-400">{s.endpoint}</p>
                </div>
              </div>
            ))}
          </Card>
          <p className="mt-2 text-xs text-slate-400">Endpoint names are illustrative for this prototype.</p>

          <Card className="mt-4 p-4">
            <p className="text-sm font-medium text-slate-200">
              Found in your sandbox: {SANDBOX_BILLS.length} approved bills due by {formatDay(nextFriday())} · {money(total)}
            </p>
            <table className="mt-2 w-full text-sm">
              <thead><tr className="text-left text-xs text-slate-400"><th className="py-1 font-medium">Vendor</th><th className="font-medium">Invoice</th><th className="font-medium">Due</th><th className="text-right font-medium">Amount</th></tr></thead>
              <tbody className="text-slate-300">
                {SANDBOX_BILLS.map((b) => (
                  <tr key={b.id} className="border-t border-slate-800">
                    <td className="py-1.5">{b.vendor}</td>
                    <td className="font-mono text-xs">{b.invoice}</td>
                    <td>{formatDay(new Date(b.due + "T12:00:00"))}</td>
                    <td className="text-right tabular-nums">{money(b.amount)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Card>

          <div className="mt-5 flex justify-end">
            <Button onClick={onNext}>Write the code →</Button>
          </div>
        </div>
      )}
    </div>
  );
}
