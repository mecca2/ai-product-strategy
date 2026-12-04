/** Any software the customer uses. A few are pre-profiled; anything else is discovered. */
export type Platform = string;

/** How the Copilot plugs BILL into the software. */
export type Route = "native" | "api" | "repo";
export type Workflow = "Pay bills (AP)" | "Get paid (AR)" | "Sync vendors";
export type CodeKind = "suitescript" | "hosted";

export interface Setup {
  platform: Platform;
  workflow: Workflow;
  goal: string;
}

export interface Component {
  name: string;
  kind: string;
  description: string;
  file?: string;
  movesMoney?: boolean;
}

/** What the Copilot learns about the connected platform. */
export interface Detection {
  platform: Platform;
  account: string;
  edition: string;
  extension: string;
  language: string;
  /** Short form for "built in …" sentences. */
  builtIn: string;
  installMethod: string;
  route: Route;
  /** Shown under the account: how the Copilot learned this (profile, public docs, repository). */
  discoveredVia: string;
  /** File name and header note for the single-file (api / repo) code. */
  codeFileName?: string;
  codeNote?: string;
  goLiveLabel: string;
  goLiveDone: string;
  found: string[];
  access: { label: string; movesMoney?: boolean }[];
  codeKind: CodeKind;
  /** Shown when the code preview is not in the platform's own language. */
  previewNote?: string;
  components: Component[];
  scheduleLabel: string;
}

export type Status = "pass" | "warn" | "fail";
export type FixId = "idempotency" | "returned" | "bankHold" | "approval";
export type CheckId =
  | "idempotent" | "approval" | "returned" | "bank"
  | "signature" | "backoff" | "secrets" | "audit";

export interface PlanStep {
  title: string;
  description: string;
  where: string;
  movesMoney: boolean;
}

export interface Scenario {
  id: number;
  title: string;
  firstRun: Status;
  explanation?: string;
  fixLabel?: string;
  fixId?: FixId;
}

export interface Check {
  id: CheckId;
  label: string;
  firstRun: Status;
  scenarioId?: number;
  reason: Record<Status, string>;
}

export interface CodeLine {
  text: string;
  tags: CheckId[];
  fix?: FixId;
}

export type CodeFiles = { name: string; lines: CodeLine[] }[];

export interface DiffLine {
  kind: "file" | "context" | "add" | "gap";
  text: string;
  lineNo?: number;
}

export interface ChatMessage {
  role: "user" | "copilot";
  text: string;
  streaming?: boolean;
}
