import { useState, type ReactNode } from "react";
import type { AccessState, Detection, FixId, Limits, Place, Scenario, Setup, Status } from "../types";
import { OWNER, SCHEDULE, TRIAL_BILLS, appName } from "../mock/data";
import { FIX_MEMORY } from "../mock/memory";
import { Modal } from "./Modal";
import { Button, StatusPill } from "./ui";

interface Props {
  setup: Setup;
  detection: Detection;
  scenarios: Scenario[];
  results: Record<number, Status>;
  fixes: ReadonlySet<FixId>;
  score: number | null;
  access: AccessState;
  limits: Limits;
  place: Place | null;
  onClose: () => void;
}

const LIMITS = "These tests cover the problems listed here. They can't promise that nothing will go wrong.";

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mt-6 first:mt-0">
      <h4 className="mb-2 text-[15px] font-semibold tracking-[-0.01em] text-ink">{title}</h4>
      <div className="rounded-[16px] bg-white px-5 py-3 text-[13.5px] leading-relaxed text-ink-2">{children}</div>
    </section>
  );
}

/** What the owner reads before approving. An accountant or auditor can use it too. */
export function LaunchPlan({ setup, detection, scenarios, results, fixes, score, access, limits, place, onClose }: Props) {
  const [copied, setCopied] = useState(false);
  const passed = scenarios.filter((s) => results[s.id] === "pass").length;
  const approval = access === "approved" ? `Approved by ${OWNER}` : access === "requested" ? `Waiting for ${OWNER}` : "Not requested yet";
  const limitText = access === "approved" ? `$${limits.perPayment.toLocaleString()} per payment, $${limits.perWeek.toLocaleString()} per week` : `${OWNER} sets these when approving`;
  const where = place === "inside" ? `Inside ${appName(detection.platform)}` : "On its own secure page";
  const rollback = ["Choose Pause payments. Nothing else goes out.", "Cancel any scheduled payments that haven't been sent.", place === "inside" ? `Remove Payments from ${appName(detection.platform)}.` : "Turn off the payment page."];
  const fixList = [...fixes].map((f) => FIX_MEMORY[f]);

  async function copy() {
    const text = [
      `Launch summary: ${setup.workflow}, ${setup.platform}`,
      `Goal: ${setup.goal}`,
      `Result: ${passed}/${scenarios.length} tests passed, safety score ${score ?? "not scored"}`,
      `Approval: ${approval}`,
      "", "Tests", ...scenarios.map((s) => `- ${s.title}: ${results[s.id] ?? "not run"} (${s.origin})`),
      "", "Protections", ...(fixList.length ? fixList.map((f) => `- ${f.label}`) : ["- None"]),
      "", `Where it lives: ${where}`, `Limits: ${limitText}`,
      "", "How to stop it", ...rollback.map((r, i) => `${i + 1}. ${r}`),
      "", LIMITS,
    ].join("\n");
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      /* clipboard unavailable; ignore in demo */
    }
  }

  return (
    <Modal eyebrow="Launch summary" title={`${setup.workflow} · ${setup.platform}`} onClose={onClose} actions={<Button onClick={copy}>{copied ? "Copied" : "Copy summary"}</Button>}>
      <Section title="Summary">
        <p>“{setup.goal}”</p>
        <p className="mt-2"><strong className="font-semibold text-ink">{passed} of {scenarios.length}</strong> tests passed · Safety score <strong className="font-semibold text-ink">{score ?? "—"}</strong></p>
        <p>Where it lives: {where}</p>
        <p>Approval: {approval}</p>
      </Section>
      <Section title="What was tested">
        {scenarios.map((s) => (
          <div key={s.id} className="flex items-center justify-between gap-4 border-t border-hairline py-2 first:border-0">
            <span>{s.title}</span><StatusPill status={results[s.id] ?? "pending"} />
          </div>
        ))}
      </Section>
      <Section title="Protections turned on">
        {fixList.length ? <ul className="list-disc space-y-1 pl-4">{fixList.map((f) => <li key={f.label}>{f.label}</li>)}</ul> : "None yet."}
      </Section>
      <Section title="What moves money"><p>Approved bills are paid {/friday/i.test(setup.goal) ? SCHEDULE : "on their due date"}, starting with a trial run of {TRIAL_BILLS.length} small bills. Limits: {limitText}.</p></Section>
      <Section title="How to stop it"><ol className="list-decimal space-y-1 pl-4">{rollback.map((r) => <li key={r}>{r}</li>)}</ol></Section>
      <p className="mt-5 rounded-[14px] bg-caution-fill/10 px-5 py-3 text-[13px] text-ink-2">{LIMITS}</p>
    </Modal>
  );
}
