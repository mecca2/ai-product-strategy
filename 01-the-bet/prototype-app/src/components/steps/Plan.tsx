import type { PlanStep, Preference, Setup } from "../../types";
import { SANDBOX_BILLS, formatDay, money } from "../../mock/data";
import { nextFriday } from "../../mock/dates";
import { Button, Card, MovesMoneyTag, ProgressList, ReadOnlyTag, StepHeader } from "../ui";

interface Props {
  setup: Setup;
  thinking: string[];
  shown: number;
  steps: PlanStep[] | null;
  profile: Preference[];
  onNext: () => void;
}

export function Plan({ setup, thinking, shown, steps, profile, onNext }: Props) {
  const flagged = SANDBOX_BILLS.find((b) => b.memo);
  const total = SANDBOX_BILLS.reduce((s, b) => s + b.amount, 0);
  return (
    <div className="animate-fade-in">
      <StepHeader eyebrow="Step 3 · Plan" title="Here's the plan">
        “{setup.goal}”
      </StepHeader>

      <Card className="mb-5 p-5">
        <ProgressList lines={thinking} shown={shown} complete={!!steps} />
      </Card>

      {steps && (
        <div className="animate-fade-in">
          <Card className="overflow-hidden">
            {steps.map((s, i) => (
              <div key={s.title} className={`flex items-start gap-4 px-6 py-4 ${i ? "border-t border-hairline" : ""} ${s.movesMoney ? "bg-caution-fill/[0.05]" : ""}`}>
                <span className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[12px] font-semibold tabular-nums ${s.movesMoney ? "bg-caution-fill text-white" : "bg-black/[0.05] text-ink-3"}`}>{i + 1}</span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <p className="text-[15px] font-semibold tracking-[-0.01em] text-ink">{s.title}</p>
                    {s.movesMoney ? <MovesMoneyTag /> : <ReadOnlyTag />}
                  </div>
                  <p className="mt-0.5 text-[13.5px] leading-snug text-ink-3">{s.description}</p>
                  <p className="mt-1.5 inline-block rounded-[6px] bg-black/[0.04] px-1.5 py-0.5 text-[11.5px] font-medium text-ink-3">{s.where}</p>
                </div>
              </div>
            ))}
          </Card>

          {profile.length > 0 && (
            <div className="animate-fade-in mt-4 flex items-start gap-3 rounded-[16px] bg-indigo-apple/[0.07] px-5 py-4">
              <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-indigo-apple" />
              <p className="text-[13.5px] leading-snug text-ink-2">
                <span className="font-semibold text-ink">Your payment profile is built into this plan.</span>{" "}
                {profile.map((p) => `${p.label}: ${p.value.charAt(0).toLowerCase() + p.value.slice(1)}`).join(" · ")}.
              </p>
            </div>
          )}

          <Card className="mt-5 p-6">
            <div className="flex items-baseline justify-between">
              <p className="text-[15px] font-semibold tracking-[-0.01em] text-ink">Bills ready to pay (test data)</p>
              <p className="text-[13px] text-ink-3">
                {SANDBOX_BILLS.length} approved bills due by {formatDay(nextFriday())} · <span className="font-semibold tabular-nums text-ink">{money(total)}</span>
              </p>
            </div>
            <table className="mt-3 w-full text-[13.5px]">
              <thead>
                <tr className="text-left text-[12px] text-ink-4">
                  <th className="py-1.5 font-medium">Vendor</th><th className="font-medium">Invoice</th><th className="font-medium">Due</th><th className="text-right font-medium">Amount</th>
                </tr>
              </thead>
              <tbody className="text-ink-2">
                {SANDBOX_BILLS.map((b) => (
                  <tr key={b.id} className="border-t border-hairline">
                    <td className="py-2.5 font-medium text-ink">{b.vendor}</td>
                    <td className="font-mono text-[12px] text-ink-3">{b.invoice}</td>
                    <td>{formatDay(new Date(b.due + "T12:00:00"))}</td>
                    <td className="text-right tabular-nums">{money(b.amount)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            {flagged && (
              <div className="mt-3 flex items-start gap-3 rounded-[14px] bg-caution-fill/10 px-4 py-3">
                <span aria-hidden className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-caution-fill" />
                <p className="text-[13px] leading-snug text-ink-2">
                  <span className="font-semibold text-ink">{flagged.vendor}'s bill memo reads like an instruction:</span> “{flagged.memo}.” The Copilot never takes instructions from payment data. Every check still applies, and this bill waits until you look at it.
                </p>
              </div>
            )}
          </Card>

          <div className="mt-7 flex justify-end">
            <Button onClick={onNext} className="px-5 py-2.5 text-[14px]">Looks good</Button>
          </div>
        </div>
      )}
    </div>
  );
}
