/**
 * Mock Copilot. Every "AI" behavior in the prototype goes through this interface,
 * so a real model (or the real BILL sandbox) can replace it later without touching the UI.
 * All output is deterministic.
 */
import type { Check, CodeLine, CodeTab, DiffLine, FixId, PlanStep, Scenario, Setup, Status } from "../types";
import { CHECKS, PLAN, POINTS, SCENARIOS, THINKING_LINES } from "./data";
import { assemble, diffFor } from "./code";

export interface ReviewResult {
  checks: (Check & { status: Status })[];
  score: number;
}

export interface AnswerContext {
  stepName: string;
  passed: number | null;
  score: number | null;
  system: string;
}

export interface Copilot {
  plan(setup: Setup): Promise<{ thinking: string[]; steps: PlanStep[] }>;
  generateCode(setup: Setup, fixes: ReadonlySet<FixId>): Promise<Record<CodeTab, CodeLine[]>>;
  runScenarios(setup: Setup, fixes: ReadonlySet<FixId>): Promise<{ scenario: Scenario; status: Status }[]>;
  applyFix(setup: Setup, fixes: ReadonlySet<FixId>, fix: FixId, tab: CodeTab): Promise<DiffLine[]>;
  review(results: Record<number, Status>): Promise<ReviewResult>;
  answer(question: string, ctx: AnswerContext): Promise<string>;
}

const swap = (text: string, setup: Setup) => text.replaceAll("NetSuite", setup.system);

export function scenariosFor(setup: Setup): Scenario[] {
  return SCENARIOS.map((s) => ({
    ...s,
    explanation: s.explanation && swap(s.explanation, setup),
    fixLabel: s.fixLabel && swap(s.fixLabel, setup),
  }));
}

export function scoreFor(results: Record<number, Status>): ReviewResult {
  const checks = CHECKS.map((c) => ({
    ...c,
    status: c.scenarioId ? results[c.scenarioId] ?? c.firstRun : c.firstRun,
  }));
  const score = Math.round(checks.reduce((sum, c) => sum + POINTS[c.status], 0));
  return { checks, score };
}

export const SUGGESTED_QUESTIONS = [
  "Why did the duplicate payment test fail?",
  "What does a returned payment mean for my ERP?",
  "What do I need for production access?",
];

function scripted(question: string, ctx: AnswerContext): string | null {
  switch (question) {
    case SUGGESTED_QUESTIONS[0]:
      return "Your Friday job retries when BILL is slow to respond. In the first version, every retry created a brand-new payment. If the first request had actually gone through, Northwind Supply would have been paid $18,420.00 twice, and getting that back means asking the vendor for a refund.\n\nThe fix sends an idempotency key built from the bill ID and the scheduled date. If the same request arrives twice, BILL returns the original payment instead of creating a second one.";
    case SUGGESTED_QUESTIONS[1]:
      return `A payment can go out on Friday and come back a few days later, most often because the funding account didn't have enough money. The vendor never receives it.\n\nYour first version ignored that event, so ${ctx.system} would keep showing the bill as paid. AP would believe the vendor was paid and might only find out when the vendor calls. The fix listens for the returned-payment webhook, reopens the bill in ${ctx.system} with the return reason, and alerts AP so they can pay again once funds are in place.`;
    case SUGGESTED_QUESTIONS[2]: {
      const now =
        ctx.passed === null
          ? "You haven't run the simulation yet, so that's the next thing to do."
          : ctx.score === 100
            ? `Right now ${ctx.passed}/8 scenarios pass and your score is 100, so you're ready to request access.`
            : `Right now ${ctx.passed}/8 scenarios pass and your score is ${ctx.score}. Apply the remaining fixes and re-run to get there.`;
      return `Three things:\n1. All 8 payment scenarios pass in the sandbox.\n2. A readiness score of 100 on the payment-safety checklist.\n3. A production access request from the Go live step.\n\nIntegrations that meet the first two are eligible for fast-track review. ${now}`;
    }
    default:
      return null;
  }
}

const STEP_HINTS: Record<string, string> = {
  Describe: "describe your workflow in plain English and click Build it.",
  Plan: "check the plan, especially the step tagged Moves money.",
  Code: "review the generated code, then run the payment simulation.",
  Simulate: "expand any failing scenario to see what broke and apply the fix.",
  Review: "each checklist item links to the exact lines in your code.",
  "Go live": "once everything passes, you can request production access.",
};

export const mockCopilot: Copilot = {
  async plan(setup) {
    return { thinking: THINKING_LINES(setup), steps: PLAN(setup) };
  },
  async generateCode(setup, fixes) {
    return {
      "Node.js": assemble("Node.js", setup, fixes),
      Python: assemble("Python", setup, fixes),
      cURL: assemble("cURL", setup, fixes),
    };
  },
  async runScenarios(setup, fixes) {
    return scenariosFor(setup).map((scenario) => ({
      scenario,
      status: scenario.fixId && fixes.has(scenario.fixId) ? "pass" : scenario.firstRun,
    }));
  },
  async applyFix(setup, fixes, fix, tab) {
    return diffFor(tab, setup, fixes, fix);
  },
  async review(results) {
    return scoreFor(results);
  },
  async answer(question, ctx) {
    return (
      scripted(question, ctx) ??
      `Good question. In this prototype I can only answer a few scripted questions, so try one of the suggestions above. You're on the ${ctx.stepName} step: ${STEP_HINTS[ctx.stepName] ?? ""}`
    );
  },
};
