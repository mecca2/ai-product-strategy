/**
 * Mock learning layer.
 * Preference loop: each setup fills in the company's payment profile, and later setups start from it.
 * Correction loop: each protection the user turns on is remembered and turned on from the start next time.
 * Deterministic, like the rest of the mock Copilot.
 */
import type { Correction, Detection, FixId, Memory, Preference, Setup } from "../types";
import { OWNER, SCHEDULE } from "./data";

export const EMPTY_MEMORY: Memory = { prefs: [], corrections: [], builds: 0 };

/** Sample network size for the shared test library. */
export const NETWORK_INTEGRATIONS = 1284;

export const FIX_MEMORY: Record<FixId, { label: string; failureType: string; networkRate: number; pref?: Omit<Preference, "source" | "build" | "on"> }> = {
  duplicate: { label: "Hold a bill that matches an invoice already paid or scheduled", failureType: "Duplicate payment", networkRate: 0.92 },
  returned: {
    label: `Reopen the bill and tell you and ${OWNER} when a payment is returned`, failureType: "Returned payment", networkRate: 0.81,
    pref: { id: "returns", label: "Returned payments", value: `Reopen the bill, and tell you and ${OWNER} the same day` },
  },
  bankHold: {
    label: "Hold payments for 7 days after a vendor's bank details change", failureType: "Vendor bank change", networkRate: 0.67,
    pref: { id: "bankHold", label: "Vendor bank changes", value: "Wait 7 days, or until you confirm by phone" },
  },
  edited: {
    label: "Ask for approval again when an approved bill changes", failureType: "Stale approval", networkRate: 0.58,
    pref: { id: "editedBills", label: "Changed bills", value: "Need a new approval" },
  },
  amount: { label: "Pay the amount due after credits", failureType: "Wrong amount", networkRate: 0.34 },
};

/** Depends on how each app stores its amounts, so the Copilot asks again instead of assuming. */
export const SUGGEST_ONLY: ReadonlySet<FixId> = new Set(["amount"]);

/** Preferences read from what the user connected and described. */
export function learnFromSetup(setup: Setup, d: Detection, build: number): Preference[] {
  const on = true;
  return [
    { id: "schedule", label: "Payment run", value: /friday/i.test(setup.goal) ? SCHEDULE : "On each bill's due date", source: "Describe", build, on },
    { id: "markPaid", label: "When bills count as paid", value: "Only when the payment clears", source: "Describe", build, on },
    { id: "approvalFlow", label: "Approvals", value: "Only pay bills already approved", source: `Connect · ${d.platform}`, build, on },
  ];
}

export function correctionFor(fix: FixId, build: number): Correction {
  const m = FIX_MEMORY[fix];
  return { fix, label: m.label, networkRate: m.networkRate, build };
}

export function prefFor(fix: FixId, build: number): Preference | null {
  const p = FIX_MEMORY[fix].pref;
  return p ? { ...p, source: "Test · a protection you turned on", build, on: true } : null;
}

/** Add without duplicating; later sources don't overwrite what the user already has. */
export function mergePrefs(have: Preference[], add: Preference[]): Preference[] {
  const ids = new Set(have.map((p) => p.id));
  return [...have, ...add.filter((p) => !ids.has(p.id))];
}

export const pct = (n: number) => `${Math.round(n * 100)}%`;
