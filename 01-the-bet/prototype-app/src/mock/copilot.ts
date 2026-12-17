/**
 * Mock Copilot. Every "AI" behavior in the prototype goes through this interface,
 * so a real model (and real platform connectors) can replace it later without touching the UI.
 * All output is deterministic.
 */
import type { Check, CodeFiles, Detection, DiffLine, FixId, Memory, Platform, PlanStep, Scenario, Setup, Status } from "../types";
import { pct } from "./memory";
import { CHECKS, CONNECT_LINES, PLAN, POINTS, SCENARIOS, THINKING_LINES, discover } from "./data";
import { assemble, diffFor } from "./code";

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
  /** Connect to the platform and work out where and in what language code can run. */
  detect(platform: Platform): Promise<{ progress: string[]; detection: Detection }>;
  plan(setup: Setup, detection: Detection): Promise<{ thinking: string[]; steps: PlanStep[] }>;
  generateCode(detection: Detection, fixes: ReadonlySet<FixId>): Promise<CodeFiles>;
  runScenarios(setup: Setup, fixes: ReadonlySet<FixId>): Promise<{ scenario: Scenario; status: Status }[]>;
  applyFix(detection: Detection, fixes: ReadonlySet<FixId>, fix: FixId): Promise<DiffLine[]>;
  review(results: Record<number, Status>): Promise<ReviewResult>;
  /** Install the generated components into the platform (sandbox or production). */
  install(detection: Detection, target: "sandbox" | "production"): Promise<string[]>;
  answer(question: string, ctx: AnswerContext): Promise<string>;
}

const swap = (text: string, setup: Setup) =>
  text.replaceAll("NetSuite", discover(setup.platform).route === "repo" ? "your app" : setup.platform);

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
  return { checks, score: Math.round(checks.reduce((sum, c) => sum + POINTS[c.status], 0)) };
}

export const SUGGESTED_QUESTIONS = [
  "Why did the duplicate payment test fail?",
  "What will this install in my system?",
  "Do I need a developer or IT?",
  "What have you learned about how we pay?",
];

function scripted(question: string, ctx: AnswerContext): string | null {
  const p = ctx.platform;
  const d = ctx.detection ?? discover(p);
  switch (question) {
    case SUGGESTED_QUESTIONS[0]:
      return "Your Friday run tries again if Payment Automation Copilot is slow to respond. In the first version, every retry sent a brand-new payment. If the first one had actually gone through, Northwind Supply would have been paid $18,420.00 twice, and getting that back means asking the vendor for a refund.\n\nThe fix gives each payment a one-time ID made from the bill and the scheduled date. If the same payment is sent twice, Payment Automation Copilot recognizes it and doesn't pay again.";
    case SUGGESTED_QUESTIONS[1]: {
      const list = d.components.map((c) => `• ${c.name} (${c.kind})`).join("\n");
      const where = d.route === "native"
        ? `Everything runs inside ${p}, written in ${d.language}. I picked that because it's what ${p} runs natively.`
        : d.route === "repo"
          ? `I'll add this to your own app's code, in ${d.language}, as a pull request your engineers review and merge.`
          : `${p} doesn't run custom code, so the automation runs in the Copilot and connects to ${p} through its API and webhooks. Any software with an API works this way.`;
      return `${where}\n\n${list}\n\nEverything is tested in your sandbox first, and you can uninstall all of it in one click.`;
    }
    case SUGGESTED_QUESTIONS[2]: {
      const admin = d.route === "native"
        ? `You'll need your ${p} admin once, to approve the connection and add the Payment Automation Copilot credentials to ${p}'s secrets vault.`
        : d.route === "repo"
          ? "For your own app, your engineers review and merge the pull request. They don't have to write it."
          : `You'll need your ${p} admin once, to approve the ${p} sign-in. Payment Automation Copilot keeps the credentials, so nothing is stored in ${p}.`;
      return `No developer needed. You describe what you want, and I write, test and install it.\n\n${admin} After that, production installs are unlocked by the safety review: all 8 scenarios passing and a score of 100.${ctx.score !== null && ctx.score < 100 ? ` You're at ${ctx.score} now.` : ""} If your IT team wants to look, the code is one click away on the Build step.`;
    }
    case SUGGESTED_QUESTIONS[3]: {
      const m = ctx.memory;
      if (!m.prefs.length && !m.corrections.length) {
        return "Nothing yet. As you build, I'll pick up how your company pays (your schedule, approval rules, how you handle returns) and remember every fix you approve. Your next integration then starts with all of it built in.";
      }
      const prefs = m.prefs.filter((x) => x.on).map((x) => `• ${x.label}: ${x.value}`).join("\n");
      const fixes = m.corrections.map((c) => `• ${c.label} (${pct(c.networkRate)} of integrations needed this)`).join("\n");
      return `Here's your payment profile so far:\n${prefs || "• Nothing turned on"}${fixes ? `\n\nAnd the fixes I'll build in from the start next time:\n${fixes}` : ""}\n\nYou can turn any preference off in Copilot memory. I can only learn to add protection, never to skip a safety check.`;
    }
    default:
      return null;
  }
}

const STEP_HINTS: Record<string, string> = {
  Connect: "type any software you use, or pick one, and connect it.",
  Describe: "say what you want in plain English and click Build it.",
  Plan: "check the plan, especially the step tagged Moves money.",
  Build: "these are the pieces I'll install. Your IT team can view the code.",
  Test: "expand any failing scenario to see what went wrong and fix it.",
  Review: "every checklist item links to the exact place it's handled.",
  "Go live": "once everything passes, you can install in production.",
};

export const mockCopilot: Copilot = {
  async detect(platform) {
    return { progress: CONNECT_LINES(platform), detection: discover(platform) };
  },
  async plan(setup, detection) {
    return { thinking: THINKING_LINES(setup), steps: PLAN(setup, detection) };
  },
  async generateCode(detection, fixes) {
    return assemble(detection, fixes);
  },
  async runScenarios(setup, fixes) {
    return scenariosFor(setup).map((scenario) => ({
      scenario,
      status: scenario.fixId && fixes.has(scenario.fixId) ? "pass" : scenario.firstRun,
    }));
  },
  async applyFix(detection, fixes, fix) {
    return diffFor(detection, fixes, fix);
  },
  async review(results) {
    return scoreFor(results);
  },
  async install(detection, target) {
    if (target === "sandbox") return [`Installing ${detection.components.length} components in a test environment…`];
    if (detection.route === "repo") {
      return ["Creating branch bill-copilot/friday-payments…", ...detection.components.map((c) => `Adding ${c.name} (${c.kind})…`), "Running your test suite: all checks pass…", "Opening pull request for your engineers…", "Production payment access approved (fast-track)…"];
    }
    return [...detection.components.map((c) => `Installing ${c.name} (${c.kind})…`), "Registering Payment Automation Copilot payment updates…", `Scheduling the first run: ${detection.scheduleLabel.replace("Fridays", "Friday")}…`, "Production payment access approved (fast-track)…"];
  },
  async answer(question, ctx) {
    return (
      scripted(question, ctx) ??
      `Good question. In this prototype I can only answer a few scripted questions, so try one of the suggestions above. You're on the ${ctx.stepName} step: ${STEP_HINTS[ctx.stepName] ?? ""}`
    );
  },
};
