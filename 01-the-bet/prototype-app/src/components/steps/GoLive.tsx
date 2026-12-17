import { useState, type ReactNode } from "react";
import type { AccessState, Detection, Limits, LiveState, Memory, Platform, Setup } from "../../types";
import { COMPANY, OWNER, PRICING, REQUEST_ID, TRIAL_BILLS, appName, formatDay, money } from "../../mock/data";
import { nextFriday } from "../../mock/dates";
import { Health } from "../Health";
import { Button, Card, Check, ProgressList, StepHeader } from "../ui";

interface Props {
  setup: Setup;
  detection: Detection;
  ready: boolean;
  total: number;
  /** null until the tests have run. */
  openIssues: number | null;
  score: number | null;
  access: AccessState;
  limits: Limits;
  live: LiveState;
  turnOnLines: string[];
  turnOnShown: number;
  memory: Memory;
  onRequest: () => void;
  onApprove: (l: Limits) => void;
  onTurnOn: () => void;
  onConfirmTrial: () => void;
  onOpenPlan: () => void;
  onNextBuild: (p: Platform) => void;
  onOpenMemory: () => void;
}

const whole = (n: number) => `$${n.toLocaleString()}`;

export function GoLive(p: Props) {
  const { detection: d, ready, access, live } = p;
  const turning = p.turnOnShown > 0 && live === "off";
  const next: Platform = d.kind === "own" ? "QuickBooks Online" : "Our own app";
  const trialTotal = TRIAL_BILLS.reduce((s, b) => s + b.amount, 0);
  return (
    <div className="animate-fade-in">
      <StepHeader eyebrow="Step 7 · Go live" title={live === "full" ? "You're live" : "Go live, safely"}>
        {live === "full" ? `Approved bills from ${appName(d.platform)} now get paid on schedule, inside ${OWNER}'s limits.` : `${OWNER} approves it and sets the limits. Then you start with a small trial run.`}
      </StepHeader>

      <Card className="p-7">
        <div className="flex items-center justify-between gap-6">
          <p className="text-[17px] font-semibold tracking-[-0.015em] text-ink">{p.setup.workflow} · {COMPANY}</p>
          <Button variant="secondary" onClick={p.onOpenPlan} className="shrink-0">View launch summary</Button>
        </div>
        <ol className="mt-6 space-y-5">
          <Gate n={1} done={ready} active={!ready} title="Every test passes">
            {ready ? `${p.total} of ${p.total} tests passed, with a score of ${p.score ?? 100}.` : p.openIssues === 0 ? "Finish the Add it step first." : p.openIssues === null ? "Run the tests first." : `Fix ${p.openIssues} thing${p.openIssues === 1 ? "" : "s"} on the Test step first.`}
          </Gate>
          <Gate
            n={2}
            done={ready && access === "approved"}
            active={ready && access !== "approved"}
            title={`${OWNER} approves and sets limits`}
            action={access === "none" && <Button onClick={p.onRequest} disabled={!ready} className="px-5 py-2.5 text-[14px]">Ask {OWNER} to approve</Button>}
          >
            {access === "approved" && ready
              ? `Up to ${whole(p.limits.perPayment)} per payment and ${whole(p.limits.perWeek)} per week.`
              : access === "requested"
                ? <>Sent to {OWNER} with the launch summary. Request <span className="font-mono">{REQUEST_ID}</span></>
                : "You can't approve your own setup. That protects you and the business."}
            {ready && access === "requested" && <OwnerApproval initial={p.limits} onApprove={p.onApprove} />}
          </Gate>
          <Gate
            n={3}
            done={live === "full"}
            active={ready && access === "approved" && live !== "full"}
            title="A small trial run"
            action={live === "off" && !turning && <Button onClick={p.onTurnOn} disabled={!ready || access !== "approved"} className="px-5 py-2.5 text-[14px]">Start trial run</Button>}
          >
            {live === "full" ? "You confirmed both payments arrived correctly." : `The first run pays only 2 small bills, ${money(trialTotal)} in total.`}
            {turning && <ProgressList lines={p.turnOnLines} shown={p.turnOnShown} className="mt-3" />}
            {live === "trial" && (
              <div className="animate-fade-in mt-3 rounded-[14px] bg-black/[0.035] p-4">
                <p className="text-[12px] text-ink-4"><strong className="font-semibold text-ink-2">Demo:</strong> we've jumped ahead to after {formatDay(nextFriday())}.</p>
                {TRIAL_BILLS.map((b) => (
                  <p key={b.id} className="mt-2 flex items-center gap-3 text-[14px] text-ink"><Check className="h-4 w-4 text-ok" /><span className="flex-1">{b.vendor}</span><span className="tabular-nums">{money(b.amount)}</span><span className="text-[12.5px] text-ok">Cleared</span></p>
                ))}
                <div className="mt-4 flex items-center justify-between gap-4">
                  <p className="text-[13px] text-ink-2">Do these look right?</p>
                  <Button onClick={p.onConfirmTrial}>Yes, pay the rest on schedule</Button>
                </div>
              </div>
            )}
          </Gate>
        </ol>
        <p className="mt-6 border-t border-hairline pt-4 text-[12.5px] text-ink-4">The tests cover the problems we know about. They can't promise nothing will go wrong, so the Copilot keeps watching after you go live.</p>
      </Card>

      {live !== "full" && (
        <Card className="mt-6 flex items-center justify-between gap-6 p-7">
          <div>
            <p className="text-[17px] font-semibold tracking-[-0.015em] text-ink">Free to set up. ${PRICING.monthly} a month once it's live.</p>
            <p className="mt-1 text-[13.5px] leading-snug text-ink-3">Includes monitoring and changes. The price stays the same however many bills you pay. Normal payment fees still apply.</p>
            <p className="mt-2 text-[12.5px] text-ink-4">At ${PRICING.hourly} an hour, it pays for itself if it saves you about {(PRICING.monthly / PRICING.hourly).toFixed(1)} hours a month.</p>
          </div>
          <span className="shrink-0 rounded-full bg-black/[0.05] px-2.5 py-0.5 text-[12px] font-medium text-ink-3">Proposed price</span>
        </Card>
      )}

      {live === "full" && (
        <>
          <Health detection={d} />
          <Card className="mt-10 bg-gradient-to-br from-indigo-apple/[0.10] to-[#af52de]/[0.04] p-7">
            <p className="text-[20px] font-semibold tracking-[-0.02em] text-ink">Your next setup starts ahead</p>
            <p className="mt-1.5 max-w-2xl text-[14px] leading-relaxed text-ink-3">
              The Copilot remembers {p.memory.prefs.filter((x) => x.on).length} things about how you pay and {p.memory.corrections.length} protections you turned on.
            </p>
            <div className="mt-5 flex items-center gap-3">
              <Button onClick={() => p.onNextBuild(next)} className="px-5 py-2.5 text-[14px]">Add payments to {next === "Our own app" ? "our own app" : next}</Button>
              <Button variant="secondary" onClick={p.onOpenMemory}>See what it learned</Button>
            </div>
          </Card>
        </>
      )}
    </div>
  );
}

/** Demo stand-in for what the owner sees on their own phone or computer. */
function OwnerApproval({ initial, onApprove }: { initial: Limits; onApprove: (l: Limits) => void }) {
  const [l, setL] = useState(initial);
  const field = (label: string, key: keyof Limits, options: number[]) => (
    <label className="text-[12.5px] text-ink-3">
      {label}
      <select value={l[key]} onChange={(e) => setL({ ...l, [key]: Number(e.target.value) })} className="mt-1 block h-9 w-40 rounded-[10px] border border-black/15 bg-white px-2 text-[14px] text-ink">
        {options.map((o) => <option key={o} value={o}>{whole(o)}</option>)}
      </select>
    </label>
  );
  return (
    <div className="animate-fade-in mt-3 rounded-[14px] border border-dashed border-black/20 p-4">
      <p className="text-[12.5px]"><strong className="font-semibold text-ink-2">Demo: this is {OWNER}'s screen.</strong> Maya wouldn't see it. New setups start with low limits.</p>
      <div className="mt-3 flex items-end gap-4">
        {field("Most per payment", "perPayment", [20000, 25000])}
        {field("Most per week", "perWeek", [50000, 75000])}
        <Button onClick={() => onApprove(l)}>Approve as {OWNER}</Button>
      </div>
    </div>
  );
}

function Gate({ n, done, active, title, action, children }: { n: number; done: boolean; active: boolean; title: string; action?: ReactNode; children: ReactNode }) {
  return (
    <li className="flex items-start gap-4">
      <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[12px] font-semibold ${done ? "bg-ok-fill text-white" : active ? "bg-accent text-white" : "bg-black/[0.06] text-ink-4"}`}>{done ? <Check className="h-3.5 w-3.5" /> : n}</span>
      <div className="min-w-0 flex-1">
        <p className={`text-[15px] font-semibold tracking-[-0.01em] ${done || active ? "text-ink" : "text-ink-3"}`}>{title}</p>
        <div className="mt-0.5 text-[13.5px] leading-snug text-ink-3">{children}</div>
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </li>
  );
}
