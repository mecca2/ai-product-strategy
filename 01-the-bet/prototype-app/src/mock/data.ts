import type { Check, Experience, Language, PlanStep, Scenario, Setup, System, Workflow } from "../types";
import { addDays, nextFriday, toISO } from "./dates";

export const LANGUAGES: Language[] = ["Node.js", "Python"];
export const SYSTEMS: System[] = ["NetSuite", "QuickBooks Online", "Sage Intacct", "Custom ERP", "Internal tool"];
export const WORKFLOWS: Workflow[] = ["Pay bills (AP)", "Get paid (AR)", "Sync vendors"];
export const EXPERIENCE: Experience[] = ["New", "Some", "Expert"];

export const MAYA_GOAL =
  "Pay approved bills from NetSuite every Friday, and mark them paid in NetSuite when the payment clears.";

export const GOAL_EXAMPLES: { label: string; goal: string; workflow: Workflow }[] = [
  { label: "Friday bill run", goal: MAYA_GOAL, workflow: "Pay bills (AP)" },
  {
    label: "Collect invoices",
    goal: "Send customer invoices from our ERP through BILL and record each payment back in the ERP when it settles.",
    workflow: "Get paid (AR)",
  },
  {
    label: "Nightly vendor sync",
    goal: "Sync new and updated vendors into BILL every night, and hold any vendor whose bank details changed until AP verifies them.",
    workflow: "Sync vendors",
  },
];

export const DEFAULT_SETUP: Setup = {
  language: "Node.js",
  system: "NetSuite",
  workflow: "Pay bills (AP)",
  experience: "Some",
  goal: MAYA_GOAL,
};

/** Identifier used in generated code for the connected system. */
export function erpIdent(system: System): string {
  return {
    NetSuite: "netsuite",
    "QuickBooks Online": "quickbooks",
    "Sage Intacct": "intacct",
    "Custom ERP": "erp",
    "Internal tool": "internalTool",
  }[system];
}

export const THINKING_LINES = (s: Setup) => [
  `Reading your goal and ${s.system} connection…`,
  "Finding approved bills due by Friday…",
  "Checking payment endpoints…",
  "Marking which steps move money…",
  "Writing the plan…",
];

export const PLAN = (s: Setup): PlanStep[] => [
  {
    title: "Sign in and start a session",
    description: "Authenticate with your sandbox credentials from environment variables.",
    endpoint: "POST /v3/login",
    movesMoney: false,
  },
  {
    title: "Fetch approved, unpaid bills due by Friday",
    description: `Pull only bills that are approved, unpaid and due on or before ${formatDay(nextFriday())}.`,
    endpoint: "GET /v3/bills?filters=approved,unpaid,due≤Fri",
    movesMoney: false,
  },
  {
    title: "Re-check each bill's approval right before paying",
    description: "Approvals can be revoked between the job starting and the payment going out.",
    endpoint: "GET /v3/bills/{id}",
    movesMoney: false,
  },
  {
    title: "Create payments with an idempotency key",
    description: "Send each payment once, even if the job retries after a timeout.",
    endpoint: "POST /v3/payments",
    movesMoney: true,
  },
  {
    title: "Listen for payment status webhooks",
    description: "Receive cleared, returned and failed events, and verify each signature.",
    endpoint: "POST /webhooks/bill (your server)",
    movesMoney: false,
  },
  {
    title: `Mark bills paid in ${s.system} only when the payment clears`,
    description: `Update ${s.system} on the cleared event, not when the payment is created.`,
    endpoint: `${s.system} API: update bill status`,
    movesMoney: false,
  },
];

const friday = nextFriday();
export const SANDBOX_BILLS = [
  { id: "00n01NWS8842", vendor: "Northwind Supply", invoice: "NW-30418", amount: 18420.0, due: toISO(friday) },
  { id: "00n01BBL1907", vendor: "Bluebird Logistics", invoice: "BBL-2291", amount: 7912.5, due: toISO(addDays(friday, -1)) },
  { id: "00n01HFW5530", vendor: "Harbor Freightworks", invoice: "HF-11873", amount: 11050.0, due: toISO(addDays(friday, -2)) },
  { id: "00n01SPC3364", vendor: "Summit Packaging Co.", invoice: "SPC-0772", amount: 4366.8, due: toISO(friday) },
  { id: "00n01CPO0218", vendor: "Cedar & Pine Office", invoice: "CPO-5521", amount: 1284.19, due: toISO(addDays(friday, -3)) },
];

export const SCENARIOS: Scenario[] = [
  { id: 1, title: "Happy path: approved bill paid on schedule", firstRun: "pass" },
  {
    id: 2,
    title: "Job retries after a timeout and tries to pay the same bill twice",
    firstRun: "fail",
    explanation:
      "There's no idempotency key, so the retry creates a second payment. Northwind Supply would be paid $18,420.00 twice, and you'd have to ask them for the money back.",
    fixLabel: "Add an idempotency key built from bill ID + scheduled date",
    fixId: "idempotency",
  },
  {
    id: 3,
    title: "Payment is returned for insufficient funds 2 days later",
    firstRun: "fail",
    explanation:
      "Nothing handles returned payments, so NetSuite keeps showing the bill as paid. The vendor never gets the money, and AP doesn't find out until the vendor calls.",
    fixLabel: "Handle the returned-payment webhook: reopen the bill in NetSuite and alert AP",
    fixId: "returned",
  },
  {
    id: 4,
    title: "Vendor's bank details changed yesterday",
    firstRun: "warn",
    explanation:
      "The code pays straight away without pausing to verify. If the change was fraudulent, $7,912.50 would go to someone else's account.",
    fixLabel: "Hold payments to vendors whose bank details changed in the last 7 days and route them for review",
    fixId: "bankHold",
  },
  {
    id: 5,
    title: "Approval is rejected after the payment was queued",
    firstRun: "fail",
    explanation:
      "The code doesn't re-check approval right before paying, so a bill an approver rejected at 9:58 would still be paid at 10:00.",
    fixLabel: "Re-fetch approval status immediately before creating the payment",
    fixId: "approval",
  },
  { id: 6, title: "Webhooks arrive out of order", firstRun: "pass" },
  { id: 7, title: "Payment exceeds the daily limit", firstRun: "pass" },
  { id: 8, title: "Session expires mid-run", firstRun: "pass" },
];

export const CHECKS: Check[] = [
  {
    id: "idempotent",
    label: "Payment creation is idempotent",
    firstRun: "fail",
    scenarioId: 2,
    reason: {
      fail: "Payments are created without an idempotency key, so retries can pay twice.",
      warn: "",
      pass: "Each payment carries a key from bill ID + scheduled date.",
    },
  },
  {
    id: "approval",
    label: "Approval is re-checked before paying",
    firstRun: "fail",
    scenarioId: 5,
    reason: {
      fail: "Approval is read once when the job starts and never again.",
      warn: "",
      pass: "Approval status is re-fetched immediately before each payment.",
    },
  },
  {
    id: "returned",
    label: "Returned payments are handled",
    firstRun: "fail",
    scenarioId: 3,
    reason: {
      fail: "Returned and failed webhooks are ignored, so the ERP stays out of date.",
      warn: "",
      pass: "Returned payments reopen the bill and alert AP.",
    },
  },
  {
    id: "bank",
    label: "Vendor bank changes are verified",
    firstRun: "warn",
    scenarioId: 4,
    reason: {
      fail: "",
      warn: "Payments go out right after a bank-detail change without review.",
      pass: "Vendors with bank changes in the last 7 days are held for review.",
    },
  },
  { id: "signature", label: "Webhook signatures are verified", firstRun: "pass", reason: { fail: "", warn: "", pass: "HMAC signature checked with a timing-safe compare." } },
  { id: "backoff", label: "Retries use backoff", firstRun: "pass", reason: { fail: "", warn: "", pass: "Rate limits and server errors back off exponentially." } },
  { id: "secrets", label: "No secrets in code (environment variables)", firstRun: "pass", reason: { fail: "", warn: "", pass: "Credentials and keys are read from environment variables." } },
  { id: "audit", label: "Every payment action is logged for audit", firstRun: "pass", reason: { fail: "", warn: "", pass: "Creates, holds, skips and webhooks write a structured audit log." } },
];

export const POINTS = { pass: 12.5, warn: 6, fail: 0 } as const;

export const MCP_SNIPPET = `{
  "mcpServers": {
    "bill-copilot": {
      "url": "https://example.invalid/bill-copilot/mcp",
      "env": { "BILL_ENV": "sandbox" }
    }
  }
}`;

export const HEALTH = {
  payments: 214,
  paid: "$1.82M",
  returnsHandled: 2,
  duplicates: 0,
  webhookRetries: 1,
  recent: [
    { vendor: "Northwind Supply", amount: 18420.0, daysAgo: 1, status: "Cleared" },
    { vendor: "Bluebird Logistics", amount: 7912.5, daysAgo: 1, status: "Cleared" },
    { vendor: "Harbor Freightworks", amount: 11050.0, daysAgo: 3, status: "Returned · bill reopened" },
    { vendor: "Cedar & Pine Office", amount: 1284.19, daysAgo: 3, status: "Cleared" },
    { vendor: "Summit Packaging Co.", amount: 4366.8, daysAgo: 5, status: "Returned · bill reopened" },
  ],
};

export const REQUEST_ID = "PRA-SBX-24817";

export function formatDay(d: Date) {
  return d.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" });
}

export const money = (n: number) =>
  n.toLocaleString("en-US", { style: "currency", currency: "USD" });
