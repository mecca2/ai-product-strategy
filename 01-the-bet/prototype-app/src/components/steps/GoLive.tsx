import type { Detection, Memory, Platform, Setup } from "../../types";
import { HEALTH, REQUEST_ID, formatDay, money } from "../../mock/data";
import { addDays, nextFriday } from "../../mock/dates";
import { Button, Card, Check, ProgressList, StepHeader } from "../ui";

interface Props {
  setup: Setup;
  detection: Detection;
  ready: boolean;
  openIssues: number;
  score: number | null;
  firstScore: number | null;
  installLines: string[];
  installShown: number;
  installed: boolean;
  onInstall: () => void;
  issuesFixed: number;
  prevented: number;
  memory: Memory;
  onNextBuild: (p: Platform) => void;
  onOpenMemory: () => void;
}

export function GoLive({ setup, detection, ready, openIssues, score, firstScore, installLines, installShown, installed, onInstall, issuesFixed, prevented, memory, onNextBuild, onOpenMemory }: Props) {
  const nextPlatform = setup.platform === "Business Central" ? "NetSuite" : "Business Central";
  const where = detection.route === "repo" ? "your vendor portal" : setup.platform;
  const installing = installShown > 0 && !installed;
  return (
    <div className="animate-fade-in">
      <StepHeader eyebrow="Step 7 · Go live" title={detection.route === "repo" ? "Send it to your engineers" : `Go live with ${setup.platform}`}>
        {detection.route === "repo" ? "When every test passes and the safety review scores 100, the Copilot opens a pull request your engineers can merge, with fast-track access to BILL's payment rails already approved." : `When every test passes and the safety review scores 100, the Copilot switches everything on in production for ${setup.platform}, with fast-track access to BILL's payment rails.`}
      </StepHeader>

      <Card className="p-7">
        {!installing && !installed && (
          <div className="flex items-center justify-between gap-6">
            <div>
              <p className="text-[17px] font-semibold tracking-[-0.015em] text-ink">{setup.workflow} · {detection.account.replace(/sandbox|test account/, "production")}</p>
              <p className="mt-0.5 text-[13.5px] text-ink-3">{detection.components.length} components · built in {detection.builtIn}</p>
              <p className={`mt-1.5 flex items-center gap-2 text-[14px] ${ready ? "text-ok" : "text-caution"}`}>
                <span className={`h-1.5 w-1.5 rounded-full ${ready ? "bg-ok-fill" : "bg-caution-fill"}`} />
                {ready ? "All checks pass. Ready to go live." : `Resolve ${openIssues || 4} issue${openIssues === 1 ? "" : "s"} before going live.`}
              </p>
            </div>
            <Button onClick={onInstall} disabled={!ready} aria-describedby="gate-note" className="shrink-0 px-5 py-2.5 text-[14px]">{detection.goLiveLabel}</Button>
          </div>
        )}
        {installing && (
          <ProgressList lines={installLines} shown={installShown} />
        )}
        {installed && (
          <div className="animate-pop">
            <div className="flex items-center gap-4">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-ok-fill text-white shadow-[0_6px_16px_rgb(52_199_89/0.4)]"><Check className="h-5 w-5" /></span>
              <div>
                <p className="text-[19px] font-semibold tracking-[-0.02em] text-ink">{detection.goLiveDone} {where}</p>
                <p className="text-[13.5px] text-ink-3">
                  {detection.route === "repo" ? "First payment run after your engineers merge" : `First payment run ${formatDay(nextFriday())}, 10:00 AM`} · Request ID <span className="font-mono text-ink-2">{REQUEST_ID}</span>
                </p>
              </div>
              <span className="ml-auto rounded-full bg-ok-fill/12 px-3 py-1 text-[12px] font-semibold text-ok">Fast-track approved</span>
            </div>
            <dl className="mt-6 grid grid-cols-4 gap-3">
              {[
                ["Scenarios passed", "8/8"],
                ["Readiness score", `${firstScore ?? 56} → ${score ?? 100}`],
                prevented > 0 ? ["Issues prevented by memory", String(prevented)] : ["Issues fixed before launch", String(issuesFixed)],
                [detection.route === "repo" ? "Changes in the pull request" : "Components installed", String(detection.components.length)],
              ].map(([k, v]) => (
                <div key={k} className="rounded-[14px] bg-black/[0.035] p-4">
                  <dt className="text-[12px] text-ink-4">{k}</dt>
                  <dd className="mt-1 text-[20px] font-semibold tracking-[-0.02em] tabular-nums text-ink">{v}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-4 text-[13px] text-ink-3">
              {detection.route === "repo" ? "Written by the Copilot to match your codebase, with the 8 payment scenarios added to your tests. Your engineers only review and merge." : `Built and set up by the Copilot, with no developer needed. You can remove everything with one click.`}
            </p>
          </div>
        )}
        <p id="gate-note" className="mt-6 border-t border-hairline pt-4 text-[12.5px] text-ink-4">
          Production installs are tied to the safety review, so everything that moves money through BILL has been tested against the same failures, whoever built it.
        </p>
      </Card>

      {installed && (
        <Card className="animate-fade-in mt-6 overflow-hidden">
          <div className="bg-gradient-to-br from-indigo-apple/[0.10] via-[#af52de]/[0.06] to-transparent p-7">
            <p className="text-gradient text-[13px] font-semibold">The next one starts ahead</p>
            <p className="mt-1 text-[22px] font-semibold tracking-[-0.02em] text-ink">
              The Copilot learned {memory.prefs.filter((p) => p.on).length} preferences and {memory.corrections.length} fixes{memory.builds > 1 ? " across your builds" : " from this build"}.
            </p>
            <p className="mt-1.5 max-w-2xl text-[14px] leading-relaxed text-ink-3">
              Your next integration starts with your payment profile filled in and every fix built in, so it passes testing the first time. The fixes also sharpen BILL's tests for every other company, without sharing your data.
            </p>
            <div className="mt-5 flex items-center gap-3">
              <Button onClick={() => onNextBuild(nextPlatform)} className="px-5 py-2.5 text-[14px]">Build the next integration in {nextPlatform}</Button>
              <Button variant="secondary" onClick={onOpenMemory}>See what it learned</Button>
            </div>
            <p className="mt-3 text-[12px] text-ink-4">Demo: Ridgeline just acquired a company that runs {nextPlatform}, and AP wants the same Friday bill run there.</p>
          </div>
        </Card>
      )}

      <div className="mt-10">
        <div className="mb-3 flex items-baseline justify-between">
          <h3 className="text-[22px] font-semibold tracking-[-0.02em] text-ink">Integration health</h3>
          <span className="rounded-full bg-black/[0.05] px-2.5 py-0.5 text-[12px] font-medium text-ink-3">After launch · sample data</span>
        </div>
        <div className="grid grid-cols-5 gap-3">
          {[
            ["Payments", String(HEALTH.payments)],
            ["Paid", HEALTH.paid],
            ["Returns handled automatically", String(HEALTH.returnsHandled)],
            ["Duplicates", String(HEALTH.duplicates)],
            ["Webhook retries", String(HEALTH.webhookRetries)],
          ].map(([k, v]) => (
            <Card key={k} className="lift p-4">
              <p className="truncate text-[12px] text-ink-4" title={k}>{k}</p>
              <p className="mt-1 text-[24px] font-semibold tracking-[-0.02em] tabular-nums text-ink">{v}</p>
              <p className="text-[11px] text-ink-4">Last 7 days</p>
            </Card>
          ))}
        </div>
        <div className="mt-3 flex items-center gap-3 rounded-[16px] bg-caution-fill/10 px-5 py-4">
          <span aria-hidden className="h-2 w-2 shrink-0 rounded-full bg-caution-fill" />
          <p className="text-[14px] text-ink-2">
            2 payments were returned for insufficient funds. Both bills were reopened in {where} and AP was notified.
          </p>
        </div>
        <Card className="mt-3 px-6 py-4">
          <p className="mb-1 text-[12px] font-medium text-ink-4">Recent payments</p>
          <table className="w-full text-[13.5px]">
            <tbody className="text-ink-2">
              {HEALTH.recent.map((r) => (
                <tr key={r.vendor} className="border-t border-hairline first:border-0">
                  <td className="py-2.5 font-medium text-ink">{r.vendor}</td>
                  <td className="text-ink-4">{addDays(new Date(), -r.daysAgo).toLocaleDateString("en-US", { month: "short", day: "numeric" })}</td>
                  <td>
                    <span className={`inline-flex items-center gap-1.5 ${r.status === "Cleared" ? "text-ok" : "text-caution"}`}>
                      <span className={`h-1.5 w-1.5 rounded-full ${r.status === "Cleared" ? "bg-ok-fill" : "bg-caution-fill"}`} />
                      {r.status}
                    </span>
                  </td>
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
