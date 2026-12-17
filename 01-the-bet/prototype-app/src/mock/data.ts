import type { Check, Detection, Platform, PlanStep, Scenario, Setup, Workflow } from "../types";
import { addDays, nextFriday, toISO } from "./dates";

export const MAYA_GOAL = "Pay approved bills every Friday, and mark them paid when the payment clears.";

export const GOAL_EXAMPLES: { label: string; goal: string; workflow: Workflow }[] = [
  { label: "Friday bill run", goal: MAYA_GOAL, workflow: "Pay bills (AP)" },
  {
    label: "Collect invoices",
    goal: "Send customer invoices through the Copilot so customers can pay online, and record each payment when it settles.",
    workflow: "Get paid (AR)",
  },
  {
    label: "Vendor sync",
    goal: "Keep our vendor list in sync with Payment Automation Copilot every night, and hold any vendor whose bank details changed until AP checks them.",
    workflow: "Sync vendors",
  },
];

export const DEFAULT_SETUP: Setup = { platform: "NetSuite", workflow: "Pay bills (AP)", goal: MAYA_GOAL };

const ACCOUNT = "Ridgeline Distribution";
export const SCHEDULE = "Fridays at 10:00 AM";

/** Quick picks on the Connect step. Anything else can be typed. */
export const SOFTWARE_SUGGESTIONS = ["NetSuite", "Salesforce", "Business Central", "QuickBooks Online", "Sage Intacct", "Procore", "ServiceTitan", "Our own app"];

const IN_HOUSE = /\b(our|own|in-house|inhouse|internal|custom|homegrown|home-grown)\b/i;

/** Identifier used in generated code for the connected software. */
export function erpIdent(p: Platform): string {
  const known: Record<string, string> = { NetSuite: "netsuite", Salesforce: "salesforce", "Business Central": "bc", "QuickBooks Online": "quickbooks", "Sage Intacct": "intacct" };
  if (known[p]) return known[p];
  if (IN_HOUSE.test(p)) return "db";
  const words = p.replace(/[^a-z0-9]+/gi, " ").trim().toLowerCase().split(" ").filter(Boolean);
  const id = words.map((w, i) => (i ? w[0].toUpperCase() + w.slice(1) : w)).join("") || "app";
  return /^\d/.test(id) ? `app${id}` : id;
}

const NATIVE_GO_LIVE = { goLiveLabel: "Install in production", goLiveDone: "Live in" };
const API_GO_LIVE = { goLiveLabel: "Turn on in production", goLiveDone: "Live with" };

const hostedComponents = (p: Platform) => [
  { name: "Copilot-hosted payment automation", kind: "Runs in the Copilot", description: `Finds approved bills in ${p} every Friday and pays them through the Copilot.`, file: "hosted_automation.js", movesMoney: true },
  { name: `${p} connection`, kind: "Secure sign-in connection", description: `Reads bills and vendors, and writes payment status back to ${p}.` },
  { name: "Payment status updates", kind: "Webhooks", description: `Marks bills paid in ${p} when payments clear, and reopens them if a payment is returned.` },
  { name: "Payment Automation Copilot status", kind: "Custom field on bills", description: `Shows each bill's Payment Automation Copilot payment status right inside ${p}.` },
];

const hostedNote = (p: Platform) => `// Copilot-hosted automation: ${p} doesn't run custom code, so Payment Automation Copilot runs this and connects through ${p}'s API.`;

/** Pre-profiled systems: the Copilot already knows where code can run in these. */
const PROFILES: Record<string, Detection> = {
  NetSuite: {
    platform: "NetSuite",
    account: `${ACCOUNT} · NetSuite sandbox`,
    edition: "NetSuite OneWorld",
    discoveredVia: "Known platform profile + your account settings",
    extension: "SuiteCloud platform: scripts, custom fields, saved searches",
    language: "SuiteScript 2.1 (JavaScript)",
    builtIn: "SuiteScript 2.1",
    installMethod: "SuiteCloud Development Framework (SDF) project",
    route: "native",
    found: ["1,284 vendor bills", "312 vendors", "Approval workflow “AP Bill Approval”", "2 bank accounts used for bill payments"],
    access: [
      { label: "Read vendor bills and vendors" },
      { label: "Add scripts, custom fields and a saved search" },
      { label: "Record bill payments in NetSuite when Payment Automation Copilot payments clear" },
      { label: "Send payments through the Copilot", movesMoney: true },
    ],
    codeKind: "suitescript",
    scheduleLabel: SCHEDULE,
    ...NATIVE_GO_LIVE,
    components: [
      { name: "Payment Automation Copilot Friday payment run", kind: "Scheduled script", description: `Runs ${SCHEDULE} and pays approved bills due that week through the Copilot.`, file: "friday_payment_run.js", movesMoney: true },
      { name: "Payment Automation Copilot payment status listener", kind: "Suitelet", description: "Receives cleared, returned and failed updates from the Copilot and updates each bill.", file: "payment_status_listener.js" },
      { name: "Payment Automation Copilot client", kind: "Script module", description: "Shared connection to the Copilot, with automatic retries and an audit trail.", file: "payments_client.js" },
      { name: "Approved bills due Friday", kind: "Saved search", description: "The list of bills the payment run picks up. Open it in NetSuite anytime." },
      { name: "Copilot payment ID, Copilot status", kind: "Custom fields on Vendor Bill", description: "Shows where each bill stands in the Copilot, right on the bill." },
      { name: "Payment Automation Copilot audit log", kind: "Custom record", description: "One row for every payment action, for audit and month-end review." },
      { name: "Payment Automation Copilot credentials", kind: "API secrets", description: "Kept in NetSuite's secrets vault, added by your admin. Never in code." },
    ],
  },
  Salesforce: {
    platform: "Salesforce",
    account: `${ACCOUNT} · Salesforce sandbox org`,
    edition: "Enterprise Edition",
    discoveredVia: "Known platform profile + your org settings",
    extension: "Salesforce Platform: Apex, Flow, Named Credentials",
    language: "Apex + Flow",
    builtIn: "Apex + Flow",
    installMethod: "Metadata API deployment to your sandbox org",
    route: "native",
    found: ["Payable object with 1,284 records", "312 vendor accounts", "Approval process “Payable Approval”"],
    access: [
      { label: "Read payables and vendor accounts" },
      { label: "Add Apex classes, a scheduled Flow and custom fields" },
      { label: "Send payments through the Copilot", movesMoney: true },
    ],
    codeKind: "suitescript",
    previewNote: "This preview shows the NetSuite version. For Salesforce, the Copilot writes the same logic as Apex classes and a scheduled Flow.",
    scheduleLabel: SCHEDULE,
    ...NATIVE_GO_LIVE,
    components: [
      { name: "BillPaymentRun", kind: "Apex class + scheduled Flow", description: `Runs ${SCHEDULE} and pays approved payables through the Copilot.`, file: "friday_payment_run.js", movesMoney: true },
      { name: "BillStatusListener", kind: "Apex REST endpoint", description: "Receives cleared, returned and failed updates from the Copilot.", file: "payment_status_listener.js" },
      { name: "Payment Automation Copilot", kind: "Named Credential", description: "Keeps the Payment Automation Copilot connection secure. Never in code.", file: "payments_client.js" },
      { name: "Copilot Payment ID, Copilot Status", kind: "Custom fields on Payable", description: "Shows where each payable stands in the Copilot." },
    ],
  },
  "Business Central": {
    platform: "Business Central",
    account: `${ACCOUNT} · Business Central sandbox environment`,
    edition: "Dynamics 365 Business Central",
    discoveredVia: "Known platform profile + your environment settings",
    extension: "AL extensions: codeunits, page extensions, job queue",
    language: "AL",
    builtIn: "AL",
    installMethod: "AL extension (.app) published to your sandbox environment",
    route: "native",
    found: ["1,284 purchase invoices", "312 vendors", "Approval workflow “Purchase Invoice Approval”"],
    access: [
      { label: "Read purchase invoices and vendors" },
      { label: "Install an extension and a job queue entry" },
      { label: "Send payments through the Copilot", movesMoney: true },
    ],
    codeKind: "suitescript",
    previewNote: "This preview shows the NetSuite version. For Business Central, the Copilot writes the same logic as an AL extension.",
    scheduleLabel: SCHEDULE,
    ...NATIVE_GO_LIVE,
    components: [
      { name: "Payment Automation Copilot Friday payment run", kind: "Job queue entry", description: `Runs ${SCHEDULE} and pays approved invoices through the Copilot.`, file: "friday_payment_run.js", movesMoney: true },
      { name: "Payment Automation Copilot status listener", kind: "API page", description: "Receives cleared, returned and failed updates from the Copilot.", file: "payment_status_listener.js" },
      { name: "Payment Automation Copilot Payments extension", kind: "AL extension (.app)", description: "Adds Payment Automation Copilot payment fields and actions to purchase invoices.", file: "payments_client.js" },
    ],
  },
  "QuickBooks Online": {
    platform: "QuickBooks Online",
    account: `${ACCOUNT} · QuickBooks Online sandbox company`,
    edition: "QuickBooks Online Advanced",
    discoveredVia: "Known platform profile + your company settings",
    extension: "No in-product code. Connects through the QuickBooks API and webhooks.",
    language: "None needed in QuickBooks. Payment Automation Copilot runs the automation (Node.js).",
    builtIn: "a Copilot-hosted automation (Node.js)",
    installMethod: "Copilot-hosted automation, connected with QuickBooks sign-in",
    route: "api",
    found: ["1,284 bills", "312 vendors", "Custom field slots available on bills"],
    access: [
      { label: "Read bills and vendors" },
      { label: "Update bill status and record bill payments" },
      { label: "Send payments through the Copilot", movesMoney: true },
    ],
    codeKind: "hosted",
    codeNote: hostedNote("QuickBooks Online"),
    scheduleLabel: SCHEDULE,
    ...API_GO_LIVE,
    components: hostedComponents("QuickBooks Online"),
  },
  "Sage Intacct": {
    platform: "Sage Intacct",
    account: `${ACCOUNT} · Sage Intacct sandbox company`,
    edition: "Sage Intacct",
    discoveredVia: "Known platform profile + your company settings",
    extension: "Smart Events can call out, but there's no general-purpose in-product code.",
    language: "None needed in Sage Intacct. Payment Automation Copilot runs the automation (Node.js).",
    builtIn: "a Copilot-hosted automation (Node.js)",
    installMethod: "Copilot-hosted automation, triggered by Sage Intacct Smart Events",
    route: "api",
    found: ["1,284 AP bills", "312 vendors", "AP approval policy enabled"],
    access: [
      { label: "Read AP bills and vendors" },
      { label: "Add a Smart Event and update bill status" },
      { label: "Send payments through the Copilot", movesMoney: true },
    ],
    codeKind: "hosted",
    codeNote: hostedNote("Sage Intacct"),
    scheduleLabel: SCHEDULE,
    ...API_GO_LIVE,
    components: hostedComponents("Sage Intacct"),
  },
};

const ALIASES: Record<string, string> = {
  qbo: "QuickBooks Online", quickbooks: "QuickBooks Online", "quickbooks online": "QuickBooks Online",
  netsuite: "NetSuite", "oracle netsuite": "NetSuite", salesforce: "Salesforce", sfdc: "Salesforce",
  "business central": "Business Central", "dynamics 365": "Business Central", "dynamics 365 business central": "Business Central", bc: "Business Central",
  "sage intacct": "Sage Intacct", intacct: "Sage Intacct",
};

/** Your own software: connect the repository, detect its language, open a pull request. */
function inHouse(name: string): Detection {
  return {
    platform: name,
    account: `${ACCOUNT} · vendor-portal repository`,
    edition: "Your in-house vendor portal",
    discoveredVia: "Read-only scan of your code repository",
    extension: "Your own codebase. The Copilot adds a module and opens a pull request.",
    language: "JavaScript (Node.js + Express), detected from your repository",
    builtIn: "JavaScript, matching your repository",
    installMethod: "Pull request to your repository, reviewed by your engineers",
    route: "repo",
    found: ["Node.js 22 · Express API", "bills table in Postgres (1,284 rows)", "Existing approval flag on bills", "Tests run on every pull request"],
    access: [
      { label: "Read your repository" },
      { label: "Open a pull request (your engineers review and merge)" },
      { label: "Send payments through the Copilot", movesMoney: true },
    ],
    codeKind: "hosted",
    codeFileName: "src/payments/bill-payments.js",
    codeNote: "// Added to your vendor portal by Payment Automation Copilot as a pull request for your engineers to review.",
    scheduleLabel: SCHEDULE,
    goLiveLabel: "Send pull request to engineers",
    goLiveDone: "Ready to merge in",
    components: [
      { name: "Payment Automation Copilot payments module", kind: "src/payments/bill-payments.js", description: "Finds approved bills every Friday and pays them through the Copilot.", file: "src/payments/bill-payments.js", movesMoney: true },
      { name: "Payment status route", kind: "POST /webhooks/payments", description: "Receives cleared, returned and failed updates from the Copilot and updates each bill." },
      { name: "Friday schedule", kind: "Scheduled job", description: `Runs the payment module ${SCHEDULE}.` },
      { name: "Bill status columns", kind: "Database migration", description: "Adds bill_payment_id and bill_status to your bills table." },
      { name: "Payment safety tests", kind: "Test suite", description: "The 8 payment scenarios, added to your tests so they run on every change." },
    ],
  };
}

/** Any other software: discover its API from public developer docs, and let Payment Automation Copilot host the automation. */
function discovered(name: string): Detection {
  return {
    platform: name,
    account: `${ACCOUNT} · ${name} test account`,
    edition: name,
    discoveredVia: `${name}'s public developer docs (sample discovery)`,
    extension: `No in-product code found in ${name}'s docs. Connects through its API and webhooks.`,
    language: `None needed in ${name}. Payment Automation Copilot runs the automation (Node.js).`,
    builtIn: "a Copilot-hosted automation (Node.js)",
    installMethod: `Copilot-hosted automation, connected with ${name} sign-in`,
    route: "api",
    found: ["Bills you owe, through the API", "Vendors and their contact details", "Webhooks when records change", "Custom fields on records"],
    access: [
      { label: "Read bills and vendors" },
      { label: "Update bill status" },
      { label: "Send payments through the Copilot", movesMoney: true },
    ],
    codeKind: "hosted",
    codeNote: hostedNote(name),
    scheduleLabel: SCHEDULE,
    ...API_GO_LIVE,
    components: hostedComponents(name),
  };
}

/** Work out where and how Payment Automation Copilot payments can run in any software. */
export function discover(input: string): Detection {
  const name = input.trim().replace(/\s+/g, " ");
  const profile = PROFILES[name] ?? PROFILES[ALIASES[name.toLowerCase()] ?? ""];
  if (profile) return profile;
  if (IN_HOUSE.test(name)) return inHouse(name);
  return discovered(name);
}

export const CONNECT_LINES = (p: Platform) => {
  const d = discover(p);
  if (d.route === "repo") return ["Connecting to your code repository (read-only)…", "Detecting languages and frameworks…", "Finding where bills and approvals live in your code…", "Checking how tests and deploys run…"];
  if (d.discoveredVia.includes("public developer docs")) return [`Signing in to ${d.platform}…`, `Reading ${d.platform}'s public developer docs…`, "Looking for scripts, plugins, apps, APIs and webhooks…", "Finding bills, vendors and approvals…"];
  return [`Signing in to your ${d.platform} sandbox…`, "Reading account and edition…", "Finding where custom code can run…", "Checking bills, vendors and approval rules…"];
};

export const THINKING_LINES = (s: Setup) => [
  "Reading your goal…",
  `Finding approved bills in ${s.platform}…`,
  "Checking Payment Automation Copilot payment options…",
  "Marking which steps move money…",
  "Writing the plan…",
];

export const PLAN = (s: Setup, d: Detection): PlanStep[] => {
  const where = d.route === "native" ? `In ${s.platform}` : d.route === "repo" ? "In your app" : "In the Copilot";
  return [
    { title: "Connect securely to the Copilot", description: d.route === "native" ? `Credentials are stored by your ${s.platform} admin, never in code.` : "Credentials are kept in a secrets vault, never in code.", where, movesMoney: false },
    { title: "Find approved, unpaid bills due by Friday", description: `Only bills that are approved, unpaid and due on or before ${formatDay(nextFriday())}.`, where, movesMoney: false },
    { title: "Re-check each bill's approval right before paying", description: "Approvals can be withdrawn between the run starting and the payment going out.", where, movesMoney: false },
    { title: "Send each payment through the Copilot, exactly once", description: "Even if the run is retried after a timeout, each bill is paid only once.", where: "Payment Automation Copilot payment rails", movesMoney: true },
    { title: "Listen for payment updates from the Copilot", description: "Cleared, returned and failed updates arrive automatically and are checked for authenticity.", where, movesMoney: false },
    { title: `Mark bills paid ${d.route === "repo" ? "in your app" : `in ${s.platform}`} only when the payment clears`, description: `${s.platform} is updated when the money arrives, not when the payment is created.`, where: d.route === "repo" ? "In your app" : `In ${s.platform}`, movesMoney: false },
  ];
};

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
    title: "Payment run retries after a timeout and tries to pay the same bill twice",
    firstRun: "fail",
    explanation:
      "Nothing stops the retry from sending the payment again. Northwind Supply would be paid $18,420.00 twice, and you'd have to ask them for the money back.",
    fixLabel: "Give each payment a one-time ID (bill + date), so a retry can never pay twice",
    fixId: "idempotency",
  },
  {
    id: 3,
    title: "Payment is returned for insufficient funds 2 days later",
    firstRun: "fail",
    explanation:
      "Nothing handles returned payments, so NetSuite keeps showing the bill as paid. The vendor never gets the money, and AP doesn't find out until the vendor calls.",
    fixLabel: "When a payment comes back, reopen the bill in NetSuite and alert AP",
    fixId: "returned",
  },
  {
    id: 4,
    title: "Vendor's bank details changed yesterday",
    firstRun: "warn",
    explanation:
      "Payments go out straight away, with no pause to check the change. If the change was fraudulent, $7,912.50 would go to someone else's account.",
    fixLabel: "Hold payments to vendors whose bank details changed in the last 7 days and route them for review",
    fixId: "bankHold",
  },
  {
    id: 5,
    title: "Approval is rejected after the payment was queued",
    firstRun: "fail",
    explanation:
      "Approval isn't checked again right before paying, so a bill an approver rejected at 9:58 would still be paid at 10:00.",
    fixLabel: "Check approval again immediately before each payment",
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
      fail: "Payments have no one-time ID, so a retry can pay a vendor twice.",
      warn: "",
      pass: "Each payment carries a one-time ID from bill + scheduled date.",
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
      fail: "Returned and failed payments are ignored, so bills stay marked paid.",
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
  { id: "signature", label: "Webhook signatures are verified", firstRun: "pass", reason: { fail: "", warn: "", pass: "Only genuine Payment Automation Copilot updates are accepted; each one is signature-checked." } },
  { id: "backoff", label: "Retries use backoff", firstRun: "pass", reason: { fail: "", warn: "", pass: "If Payment Automation Copilot is busy, the run waits longer between each retry." } },
  { id: "secrets", label: "No secrets in code", firstRun: "pass", reason: { fail: "", warn: "", pass: "Credentials stay in the platform secrets vault, not in code." } },
  { id: "audit", label: "Every payment action is logged for audit", firstRun: "pass", reason: { fail: "", warn: "", pass: "Creates, holds, skips and webhooks write a structured audit log." } },
];

export const POINTS = { pass: 12.5, warn: 6, fail: 0 } as const;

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

export const REQUEST_ID = "INS-24817";

export function formatDay(d: Date) {
  return d.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" });
}

export const money = (n: number) =>
  n.toLocaleString("en-US", { style: "currency", currency: "USD" });
