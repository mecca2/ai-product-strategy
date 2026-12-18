/** The software a business runs on. The Copilot embeds payments in niche, customized and custom software. */
export type Platform = string;
export type Workflow = "Pay bills" | "Collect payments";

export interface Setup {
  platform: Platform;
  workflow: Workflow;
  goal: string;
}

/**
 * offShelf: off-the-shelf software such as QuickBooks. Out of scope: simple integrations there are standard work.
 * known: a niche app other customers have already connected. A shared app record means most answers are known.
 * new: a niche app nobody has connected yet. The Copilot works out its bills from an export or its API.
 * own: software the company built or had built for it.
 */
export type AppKind = "offShelf" | "known" | "new" | "own";

/** What the Copilot learns about the connected software. */
export interface Detection {
  platform: Platform;
  kind: AppKind;
  account: string;
  edition: string;
  source: string;
  /** How bills get from the software to the Copilot. */
  billsFrom: string;
  found: string[];
  access: { label: string; movesMoney?: boolean }[];
  /** Known apps only: who adds it, and the steps. */
  guide?: { who: string; steps: string[] };
}

/** Where the payment tool lives. */
export type Place = "inside" | "hosted";

export type Status = "pass" | "warn" | "fail";
export type FixId = "duplicate" | "returned" | "bankHold" | "edited" | "amount";
export type CheckId = "duplicate" | "edited" | "returned" | "bank" | "amount" | "genuine" | "private" | "roles" | "audit";

export interface PlanStep {
  title: string;
  description: string;
  where: string;
  movesMoney: boolean;
}

export interface Scenario {
  id: number;
  title: string;
  /** Protections and incidents are filed by problem type, so they carry over between workflows and software. */
  failureType: string;
  /** required: set by our payments team, can't be removed. added: chosen by the Copilot for this setup. */
  origin: "required" | "added";
  firstRun: Status;
  explanation?: string;
  fixLabel?: string;
  fixId?: FixId;
  /** The test that proves the protection works (confident tier). */
  proof?: string;
  /** Uncertain tier: what the Copilot can't confirm, and the one question it asks. */
  unsure?: { because: string; question: string; options: { label: string; result: string; safe: boolean }[] };
}

export interface Check {
  id: CheckId;
  label: string;
  firstRun: Status;
  scenarioId?: number;
  reason: Record<Status, string>;
}

/** Launch: every test must pass, then the business owner approves and sets limits. */
export type AccessState = "none" | "requested" | "approved";
/** The first run is a small trial. The full automation starts once someone confirms it looks right. */
export type LiveState = "off" | "trial" | "full";
export interface Limits { perPayment: number; perWeek: number }

export interface ChatMessage {
  role: "user" | "copilot";
  text: string;
  streaming?: boolean;
}

/* ---------- Learning loops ---------- */

/** Preference loop: something the Copilot learned about how this company runs payments. */
export interface Preference {
  id: string;
  label: string;
  value: string;
  /** Where in the flow it was learned. */
  source: string;
  /** Which setup taught it (1 = first). */
  build: number;
  on: boolean;
}

/** Correction loop: a protection the Copilot will turn on by itself next time. */
export interface Correction {
  fix: FixId;
  label: string;
  /** Share of connected businesses that needed the same protection (sample number). */
  networkRate: number;
  build: number;
}

export interface Memory {
  prefs: Preference[];
  corrections: Correction[];
  /** Completed setups. */
  builds: number;
}

/** A transient "Copilot learned…" notice. */
export interface Learning {
  id: number;
  kind: "preference" | "correction";
  text: string;
}
