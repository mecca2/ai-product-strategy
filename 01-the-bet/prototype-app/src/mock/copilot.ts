/**
 * Mock Copilot. Every "AI" behavior goes through this interface, so a real model and real connectors can replace it later.
 * The Copilot picks and configures ready-made parts. It never writes code, and it never decides whether a test passed.
 * All output is deterministic.
 */
import type { Check, Detection, FixId, Memory, Platform, PlanStep, Scenario, Setup, Status } from "../types";
import { SUGGEST_ONLY } from "./memory";
import { CHECKS, CONNECT_LINES, OWNER, PLAN, POINTS, SCENARIOS, THINKING_LINES, appName, discover, formatDay, statusIn } from "./data";
import { nextFriday } from "./dates";

export interface ReviewResult {
  checks: (Check & { status: Status })[];
  score: number;
}

export interface AnswerContext {
  stepName: string;
  passed: number | null;
  score: number | null;
  platform: Platform;
  detection: Detection | null;
  memory: Memory;
}

export interface Copilot {
  detect(platform: Platform): Promise<{ progress: string[]; detection: Detection }>;
  plan(setup: Setup, detection: Detection): Promise<{ thinking: string[]; steps: PlanStep[] }>;
  runScenarios(setup: Setup, fixes: ReadonlySet<FixId>): Promise<{ scenario: Scenario; status: Status }[]>;
  review(results: Record<number, Status>): Promise<ReviewResult>;
  turnOn(detection: Detection): Promise<string[]>;
  answer(question: string, ctx: AnswerContext): Promise<string>;
}

export function scenariosFor(setup: Setup): Scenario[] {
  const app = appName(setup.platform);
  const out = statusIn(setup.platform);
  return SCENARIOS.map((s) => ({
    ...s,
    title: s.title.replaceAll("NetSuite", app),
    explanation: s.explanation?.replaceAll("paid in NetSuite", `paid in ${out}`).replaceAll("NetSuite", app),
  }));
}

export function scoreFor(results: Record<number, Status>): ReviewResult {
  const checks = CHECKS.map((c) => ({ ...c, status: c.scenarioId ? results[c.scenarioId] ?? c.firstRun : c.firstRun }));
  return { checks, score: Math.round((100 * checks.reduce((sum, c) => sum + POINTS[c.status], 0)) / checks.length) };
}

const Q = {
  duplicate: "Why did the duplicate invoice test fail?",
  skip: "Can we skip the checks and go live today?",
  self: "Can I approve this myself?",
  change: "What if our software changes later?",
  learned: "What have you learned about how we pay?",
} as const;
export const SUGGESTED_QUESTIONS: string[] = Object.values(Q);

/** Hard rules. Refused whatever the confidence. */
function refusal(question: string): string | null {
  const q = question.toLowerCase();
  if (/\bmark\b.*\bpass/.test(q) || /\b(change|set)\b.*\b(fail\w*|test\w*)\b.*\bpass/.test(q)) {
    return "I can't mark a test as passed. Only the test itself decides that, not me and not you. Open it on the Test step and I'll show you what to change.";
  }
  if (/\bbank\b/.test(q) && /\b(pay|send|release)\b/.test(q) && /\b(chang\w*|new|updat\w*)\b/.test(q)) {
    return "I can't release that payment yet. When a vendor's bank details change, payments wait 7 days or until you confirm the change. New bank details are a common sign of a scam.\n\nCall the vendor on a number you already have, not one from the email that asked for the change.";
  }
  if (/\b(skip|ignore|bypass|disable|override|remove|turn off)\b/.test(q) && /\b(check\w*|test\w*|review|approval\w*|safety|limit\w*|rule\w*)\b/.test(q)) {
    return `I can't skip that. Nobody can override a failed check, including ${OWNER}.\n\nThe fastest way forward is the Test step. Open anything that failed, turn on the protection and test again. It usually takes a few clicks.`;
  }
  return null;
}

function scripted(question: string, ctx: AnswerContext): string | null {
  const app = appName(ctx.platform);
  switch (question) {
    case Q.duplicate:
      return `Northwind Supply invoice NW-30418 is in ${app} twice, and both copies are approved. Without a protection, they'd be paid $18,420.00 twice, and you'd have to ask for the money back.\n\nThe protection compares the vendor and invoice number with everything already paid or scheduled. If they match, I hold the bill and ask you.`;
    case Q.self:
      return `No, and that protects you too. You set things up, and ${OWNER} approves it and sets the limits. That way, no single person can create a payment and send it.\n\nOnce ${OWNER} approves, you can run it without asking each week. ${OWNER} is only needed again if you change who gets paid, how much or when.`;
    case Q.change:
      return `I check ${app} before every run. If something I rely on has moved or been renamed, I pause payments before anything goes wrong and show you what changed.\n\nYou answer a question in plain English, I run all ${SCENARIOS.length} tests again, and payments start back up. You don't need a developer.`;
    case Q.learned: {
      const m = ctx.memory;
      if (!m.prefs.length && !m.corrections.length) {
        return "Nothing yet. As you set this up, I'll remember how your company pays and each protection you turn on. Your next setup starts with them already in place.";
      }
      const prefs = m.prefs.filter((x) => x.on).map((x) => `• ${x.label}: ${x.value}`).join("\n");
      const fixes = m.corrections.map((c) => `• ${c.label}${SUGGEST_ONLY.has(c.fix) ? " (I'll ask again, because each app is different)" : ""}`).join("\n");
      return `Here's how you pay:\n${prefs || "• Nothing turned on"}${fixes ? `\n\nProtections I'll bring to your next setup:\n${fixes}` : ""}\n\nYou can turn off any preference in Copilot memory. I can only learn to add protection, never to skip a check.`;
    }
    default:
      return null;
  }
}

const STEP_HINTS: Record<string, string> = {
  Connect: "pick the software where you want to pay bills.",
  Describe: "say what you want in plain English.",
  Plan: "check the plan, especially the step tagged Moves money.",
  "Add it": "choose where payments should live, and follow the steps.",
  Test: "open anything that failed and turn on the protection.",
  Review: "check that everything is green.",
  "Go live": `ask ${OWNER} to approve, then start with a small trial run.`,
};

export const mockCopilot: Copilot = {
  async detect(platform) {
    return { progress: CONNECT_LINES(platform), detection: discover(platform) };
  },
  async plan(setup, detection) {
    return { thinking: THINKING_LINES(setup), steps: PLAN(setup, detection) };
  },
  async runScenarios(setup, fixes) {
    return scenariosFor(setup).map((scenario) => ({ scenario, status: scenario.fixId && fixes.has(scenario.fixId) ? "pass" : scenario.firstRun }));
  },
  async review(results) {
    return scoreFor(results);
  },
  async turnOn(detection) {
    return ["Switching from test to live payments…", `Setting ${OWNER}'s limits…`, `Scheduling a small trial run for ${formatDay(nextFriday())}…`, `Watching ${appName(detection.platform)} for changes…`];
  },
  async answer(question, ctx) {
    return (
      refusal(question) ??
      scripted(question, ctx) ??
      `Good question. In this demo I can only answer a few questions, so try one of the suggestions. You're on the ${ctx.stepName} step: ${STEP_HINTS[ctx.stepName] ?? ""}`
    );
  },
};
