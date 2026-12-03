export type Language = "Node.js" | "Python";
export type System = "NetSuite" | "QuickBooks Online" | "Sage Intacct" | "Custom ERP" | "Internal tool";
export type Workflow = "Pay bills (AP)" | "Get paid (AR)" | "Sync vendors";
export type Experience = "New" | "Some" | "Expert";
export type CodeTab = "Node.js" | "Python" | "cURL";

export interface Setup {
  language: Language;
  system: System;
  workflow: Workflow;
  experience: Experience;
  goal: string;
}

export type Status = "pass" | "warn" | "fail";
export type FixId = "idempotency" | "returned" | "bankHold" | "approval";
export type CheckId =
  | "idempotent" | "approval" | "returned" | "bank"
  | "signature" | "backoff" | "secrets" | "audit";

export interface PlanStep {
  title: string;
  description: string;
  endpoint: string;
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

export interface DiffLine {
  kind: "context" | "add" | "gap";
  text: string;
  lineNo?: number;
}

export interface Bill {
  id: string;
  vendor: string;
  invoice: string;
  amount: number;
  due: string;
}

export interface ChatMessage {
  role: "user" | "copilot";
  text: string;
  streaming?: boolean;
}
