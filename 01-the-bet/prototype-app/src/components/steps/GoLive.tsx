import type { Setup } from "../../types";
import { HEALTH, REQUEST_ID, money } from "../../mock/data";
import { addDays } from "../../mock/dates";
import { Button, Card, Check, StepHeader } from "../ui";

interface Props {
  setup: Setup;
  ready: boolean;
  openIssues: number;
  score: number | null;
  firstScore: number | null;
  requested: boolean;
  onRequest: () => void;
}

export function GoLive({ setup, ready, openIssues, score, firstScore, requested, onRequest }: Props) {
  return (
    <div className="animate-fade-in">
      <StepHeader eyebrow="Step 6 · Go live" title="Request production access">
        Integrations that pass every simulation scenario and score 100 on the payment-safety review are eligible for fast-track review.
      </StepHeader>

      <Card className="p-5">
        {!requested ? (
          <div className="flex items-center justify-between gap-6">
            <div>
              <p className="text-sm font-semibold text-slate-100">{setup.workflow} · {setup.system} · {setup.language}</p>
              <p className={`mt-1 text-sm ${ready ? "text-emerald-300" : "text-amber-300"}`}>
                {ready ? "All checks pass. Ready for fast-track review." : `Resolve ${openIssues || 4} issue${openIssues === 1 ? "" : "s"} to unlock fast-track review.`}
              </p>
            </div>
            <Button onClick={onRequest} disabled={!ready} aria-describedby="gate-note">Request production access</Button>
          </div>
        ) : (
          <div className="animate-pop">
            <div className="flex items-center gap-3">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-500 text-slate-950"><Check /></span>
              <div>
                <p className="font-semibold text-slate-50">Production access requested</p>
                <p className="text-sm text-slate-300">Request ID <span className="font-mono text-slate-100">{REQUEST_ID}</span></p>
              </div>
              <span className="ml-auto rounded-full bg-emerald-500/15 px-2.5 py-1 text-xs font-semibold text-emerald-300 ring-1 ring-emerald-500/30">Fast-track eligible</span>
            </div>
            <dl className="mt-4 grid grid-cols-4 gap-3 text-sm">
              {[
                ["Scenarios passed", "8/8"],
                ["Readiness score", `${firstScore ?? 56} → ${score ?? 100}`],
                ["Issues fixed before launch", "4"],
                ["Money-moving steps reviewed", "1 of 1"],
              ].map(([k, v]) => (
                <div key={k} className="rounded-lg bg-slate-950 p-3 ring-1 ring-slate-800">
                  <dt className="text-xs text-slate-400">{k}</dt>
                  <dd className="mt-0.5 font-semibold tabular-nums text-slate-100">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        )}
        <p id="gate-note" className="mt-4 border-t border-slate-800 pt-3 text-xs text-slate-400">
          Production access is tied to the safety review, so every integration that moves money has been tested against the same failures.
        </p>
      </Card>

      <div className="mt-6">
        <div className="mb-2 flex items-baseline justify-between">
          <h3 className="text-base font-semibold text-slate-100">Integration health</h3>
          <span className="rounded bg-slate-800 px-2 py-0.5 text-xs text-slate-300">After launch (sample data)</span>
        </div>
        <div className="grid grid-cols-5 gap-3">
          {[
            ["Payments", String(HEALTH.payments)],
            ["Paid", HEALTH.paid],
            ["Returns handled automatically", String(HEALTH.returnsHandled)],
            ["Duplicates", String(HEALTH.duplicates)],
            ["Webhook retries", String(HEALTH.webhookRetries)],
          ].map(([k, v]) => (
            <Card key={k} className="p-3">
              <p className="text-xs text-slate-400">{k}</p>
              <p className="mt-0.5 text-lg font-semibold tabular-nums text-slate-50">{v}</p>
              <p className="text-[11px] text-slate-400">Last 7 days</p>
            </Card>
          ))}
        </div>
        <div className="mt-3 flex gap-3 rounded-lg bg-amber-500/10 p-4 ring-1 ring-amber-500/30">
          <span aria-hidden className="text-amber-300">●</span>
          <p className="text-sm text-amber-100">
            2 payments were returned for insufficient funds. Both bills were reopened in {setup.system} and AP was notified.
          </p>
        </div>
        <Card className="mt-3 p-4">
          <p className="mb-1 text-xs font-medium text-slate-400">Recent payments</p>
          <table className="w-full text-sm">
            <tbody className="text-slate-300">
              {HEALTH.recent.map((r) => (
                <tr key={r.vendor} className="border-t border-slate-800 first:border-0">
                  <td className="py-1.5">{r.vendor}</td>
                  <td className="text-slate-400">{addDays(new Date(), -r.daysAgo).toLocaleDateString("en-US", { month: "short", day: "numeric" })}</td>
                  <td className={r.status === "Cleared" ? "text-emerald-300" : "text-amber-300"}>{r.status}</td>
                  <td className="text-right tabular-nums">{money(r.amount)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      </div>
    </div>
  );
}
