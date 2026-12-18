import { useState } from "react";
import type { Detection } from "../types";
import { HEALTH, OWNER, SCENARIOS, appName, money, statusIn } from "../mock/data";
import { addDays } from "../mock/dates";
import { Button, Card, Check, sleep } from "./ui";

function Choice({ name, options, value, onChange }: { name: string; options: string[]; value: string | null; onChange: (v: string) => void }) {
  return (
    <div className="mt-2 flex flex-wrap gap-2">
      {options.map((o) => (
        <label key={o} className={`flex cursor-pointer items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-[13px] font-medium ${value === o ? "text-accent shadow-[0_0_0_2px_rgb(0_113_227/0.6)]" : "text-ink-2 shadow-[0_0_0_1px_rgb(0_0_0/0.12)]"}`}>
          <input type="radio" name={name} checked={value === o} onChange={() => onChange(o)} className="accent-[#0071e3]" />{o}
        </label>
      ))}
    </div>
  );
}

/** The customer's software changed. Payments pause, the user answers one question, everything is tested again. */
function AppChanged({ app, shared }: { app: string; shared: boolean }) {
  const [pick, setPick] = useState<string | null>(null);
  const [state, setState] = useState<"paused" | "testing" | "fixed">("paused");
  const right = "Balance due ($7,912.50)";
  if (state === "fixed") {
    return (
      <Card className="animate-pop mt-3 flex items-center gap-4 p-6">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-ok-fill text-white"><Check /></span>
        <div>
          <p className="text-[15px] font-semibold text-ink">Fixed. Payments are running again.</p>
          <p className="text-[13px] text-ink-3">All {SCENARIOS.length} tests passed, and “Balance due” matched the amounts on your last {HEALTH.payments} bills. {OWNER} was told. No new approval was needed, because who gets paid, how much and when stayed the same.{shared && ` I also checked the other businesses on ${app}, so they won't hit this.`}</p>
        </div>
      </Card>
    );
  }
  return (
    <Card className="mt-3 p-6">
      <div className="flex items-center justify-between gap-4">
        <p className="text-[15px] font-semibold tracking-[-0.01em] text-ink">{app.charAt(0).toUpperCase() + app.slice(1)} changed, so payments are paused</p>
        <span className="shrink-0 rounded-full bg-caution-fill/15 px-3 py-1 text-[12px] font-semibold text-caution">Needs your answer</span>
      </div>
      <p className="mt-1.5 text-[14px] leading-relaxed text-ink-2">The “Amount due” column is gone. I stopped before paying anything.</p>
      <fieldset className="mt-4" disabled={state === "testing"}>
        <legend className="text-[13.5px] font-semibold text-ink">Which one shows what you owe Bluebird Logistics?</legend>
        <Choice name="changed" options={[right, "Original total ($8,212.50)"]} value={pick} onChange={setPick} />
      </fieldset>
      {pick && pick !== right && <p role="status" className="mt-3 text-[13px] text-caution">That doesn't match what you paid on earlier bills, so it may not include credits. Try the other one.</p>}
      <Button className="mt-4" disabled={pick !== right || state === "testing"} onClick={async () => { setState("testing"); await sleep(2000); setState("fixed"); }}>
        {state === "testing" ? `Running ${SCENARIOS.length} tests…` : "Test and start again"}
      </Button>
    </Card>
  );
}

/** Everyday changes, in plain English. */
function ChangeSomething() {
  const [ask, setAsk] = useState<string | null>(null);
  const [sent, setSent] = useState(false);
  const money_ = ask !== null && ask !== "Send me a summary each Friday";
  return (
    <Card className="mt-3 p-6">
      <fieldset>
        <legend className="text-[15px] font-semibold tracking-[-0.01em] text-ink">Want to change something?</legend>
        <Choice name="tweak" options={["Pay on Thursdays instead", "Send me a summary each Friday"]} value={ask} onChange={(v) => { setAsk(v); setSent(false); }} />
      </fieldset>
      {ask && (
        <div className="animate-fade-in mt-4 flex items-center justify-between gap-4">
          <p role="status" className="text-[13.5px] text-ink-2">
            {sent ? (money_ ? `Tested and sent to ${OWNER}. Payments stay on Fridays until ${OWNER} approves.` : "Done. Your first summary arrives this Friday.") : money_ ? `This changes when money goes out, so ${OWNER} approves it first.` : "This doesn't affect payments, so you can turn it on yourself."}
          </p>
          {!sent && <Button className="shrink-0" onClick={() => setSent(true)}>{money_ ? `Test and send to ${OWNER}` : "Turn it on"}</Button>}
        </div>
      )}
    </Card>
  );
}

export function Health({ detection }: { detection: Detection }) {
  const app = appName(detection.platform);
  return (
    <div className="animate-fade-in mt-10">
      <div className="mb-3 flex items-baseline justify-between">
        <h3 className="text-[22px] font-semibold tracking-[-0.02em] text-ink">Two months later</h3>
        <span className="rounded-full bg-black/[0.05] px-2.5 py-0.5 text-[12px] font-medium text-ink-3">Sample data</span>
      </div>
      <div className="grid grid-cols-4 gap-3">
        {[
          ["Payments made", String(HEALTH.payments)],
          ["Total paid", HEALTH.paid],
          ["Returns handled", String(HEALTH.returnsHandled)],
          ["Duplicates held", String(HEALTH.duplicatesHeld)],
        ].map(([k, v]) => (
          <Card key={k} className="p-4">
            <p className="text-[12px] text-ink-4">{k}</p>
            <p className="mt-1 text-[22px] font-semibold tracking-[-0.02em] tabular-nums text-ink">{v}</p>
          </Card>
        ))}
      </div>

      <AppChanged app={app} shared={detection.kind === "known"} />
      <ChangeSomething />

      <Card className="mt-3 p-6">
        <p className="text-[15px] font-semibold tracking-[-0.01em] text-ink">When the Copilot isn't sure</p>
        <p className="mt-1.5 text-[14px] leading-relaxed text-ink-2">
          “2 payment updates don't match any bill, and I don't know why. I won't guess with real money. I've paused those 2 payments, told you and {OWNER}, and opened a case with support.”
        </p>
      </Card>

      <Card className="mt-3 px-6 py-4">
        <p className="mb-1 text-[12px] font-medium text-ink-4">Recent payments, shown in {statusIn(detection.platform)}</p>
        <table className="w-full text-[13.5px]">
          <tbody className="text-ink-2">
            {HEALTH.recent.map((r) => (
              <tr key={r.vendor} className="border-t border-hairline first:border-0">
                <td className="py-2.5 font-medium text-ink">{r.vendor}</td>
                <td className="text-ink-4">{addDays(new Date(), -r.daysAgo).toLocaleDateString("en-US", { month: "short", day: "numeric" })}</td>
                <td className={r.status === "Cleared" ? "text-ok" : "text-caution"}>{r.status}</td>
                <td className="text-right tabular-nums">{money(r.amount)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
}
