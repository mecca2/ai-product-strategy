/**
 * Mock learning layer for the two flywheel loops.
 * Preference loop: each build fills in the company's payment profile, and later builds start from it.
 * Correction loop: each fix the user applies is stored, pre-applied next time and shared,
 * anonymized, with BILL's scenario library.
 * Deterministic, like the rest of the mock Copilot.
 */
import type { Correction, Detection, FixId, Memory, Preference, Setup } from "../types";
import { SCHEDULE } from "./data";

export const EMPTY_MEMORY: Memory = { prefs: [], corrections: [], builds: 0 };

/** Anonymized network size the scenario library learns from (illustrative). */
export const NETWORK_INTEGRATIONS = 1284;

export const FIX_MEMORY: Record<FixId, { label: string; networkRate: number; pref?: Omit<Preference, "source" | "build" | "on"> }> = {
  idempotency: { label: "Give every payment a one-time ID so a retry can never pay twice", networkRate: 0.92 },
  returned: {
    label: "Reopen the bill and alert AP when a payment is returned",
    networkRate: 0.81,
    pref: { id: "returns", label: "Returned payments", value: "Reopen the bill and notify AP the same day" },
  },
  bankHold: {
    label: "Hold payments to a vendor for 7 days after their bank details change",
    networkRate: 0.67,
    pref: { id: "bankHold", label: "Vendor bank changes", value: "Hold payments for 7 days and ask AP to confirm" },
  },
  approval: {
    label: "Re-check each bill's approval right before paying",
    networkRate: 0.58,
    pref: { id: "approvalRecheck", label: "Approvals", value: "Re-check approval right before every payment" },
  },
};

/** Preferences read from what the user connected and described. */
export function learnFromSetup(setup: Setup, d: Detection, build: number): Preference[] {
  const approval = d.found.find((f) => /approval/i.test(f));
  const prefs: Preference[] = [
    { id: "schedule", label: "Payment run", value: /friday/i.test(setup.goal) ? SCHEDULE : "Weekly, on the day AP picks", source: "Describe · your goal", build, on: true },
    { id: "markPaid", label: "When bills count as paid", value: /clear/i.test(setup.goal) ? "Only when the payment clears" : "When the payment is sent", source: "Describe · your goal", build, on: true },
  ];
  if (approval) prefs.push({ id: "approvalFlow", label: "Approval workflow", value: "Bills must pass your AP approval workflow first", source: `Connect · ${approval.replace(/^Approval workflow\s*/i, "")} in ${d.platform}`, build, on: true });
  prefs.push({ id: "largePayments", label: "Large payments", value: "Over $15,000 needs a second approver", source: "Connect · your past approvals", build, on: true });
  return prefs;
}

export function correctionFor(fix: FixId, build: number): Correction {
  const m = FIX_MEMORY[fix];
  return { fix, label: m.label, networkRate: m.networkRate, build };
}

export function prefFor(fix: FixId, build: number): Preference | null {
  const p = FIX_MEMORY[fix].pref;
  return p ? { ...p, source: `Test · your fix`, build, on: true } : null;
}

/** Add without duplicating; later sources don't overwrite what the user already has. */
export function mergePrefs(have: Preference[], add: Preference[]): Preference[] {
  const ids = new Set(have.map((p) => p.id));
  return [...have, ...add.filter((p) => !ids.has(p.id))];
}

export const pct = (n: number) => `${Math.round(n * 100)}%`;
