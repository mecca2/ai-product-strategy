import { useEffect, useMemo, useRef, useState } from "react";
import type { CheckId, CodeLine, CodeTab, DiffLine, FixId, PlanStep, Setup, Status } from "./types";
import { DEFAULT_SETUP } from "./mock/data";
import { mockCopilot, scenariosFor, type ReviewResult } from "./mock/copilot";
import { Header } from "./components/Header";
import { STEP_NAMES, Stepper } from "./components/Stepper";
import { SummaryStrip } from "./components/SummaryStrip";
import { ChatPanel } from "./components/ChatPanel";
import { Describe } from "./components/steps/Describe";
import { Plan } from "./components/steps/Plan";
import { Code } from "./components/steps/Code";
import { Simulate } from "./components/steps/Simulate";
import { Review } from "./components/steps/Review";
import { GoLive } from "./components/steps/GoLive";
import { sleep } from "./components/ui";

const CHECK_FIX: Partial<Record<CheckId, FixId>> = {
  idempotent: "idempotency",
  approval: "approval",
  returned: "returned",
  bank: "bankHold",
};

const countPass = (r: Record<number, Status> | null) => (r ? Object.values(r).filter((s) => s === "pass").length : 0);

export default function App() {
  const [step, setStep] = useState(0);
  const [maxStep, setMaxStep] = useState(0);
  const [done, setDone] = useState<Set<number>>(new Set());
  const [setup, setSetup] = useState<Setup>(DEFAULT_SETUP);
  const [built, setBuilt] = useState<Setup>(DEFAULT_SETUP);

  // Plan
  const [thinking, setThinking] = useState<string[]>([]);
  const [shown, setShown] = useState(0);
  const [planSteps, setPlanSteps] = useState<PlanStep[] | null>(null);

  // Code
  const [code, setCode] = useState<Record<CodeTab, CodeLine[]> | null>(null);
  const [codeTab, setCodeTab] = useState<CodeTab>("Node.js");
  const [codeFocus, setCodeFocus] = useState<CheckId | null>(null);
  const [focusMissing, setFocusMissing] = useState(false);
  const [fixes, setFixes] = useState<Set<FixId>>(new Set());
  const [recentFixes, setRecentFixes] = useState<Set<FixId>>(new Set());
  const [diffs, setDiffs] = useState<Partial<Record<FixId, DiffLine[]>>>({});

  // Simulation
  const [results, setResults] = useState<Record<number, Status>>({});
  const [lastCompleted, setLastCompleted] = useState<Record<number, Status> | null>(null);
  const [firstRun, setFirstRun] = useState<Record<number, Status> | null>(null);
  const [running, setRunning] = useState(false);
  const [runningId, setRunningId] = useState<number | null>(null);

  // Review + go live
  const [review, setReview] = useState<ReviewResult | null>(null);
  const [firstReview, setFirstReview] = useState<ReviewResult | null>(null);
  const [requested, setRequested] = useState(false);
  const [chatOpen, setChatOpen] = useState(true);

  const planToken = useRef(0);
  const runToken = useRef(0);
  const mainRef = useRef<HTMLDivElement>(null);
  const scenarios = useMemo(() => scenariosFor(built), [built]);

  useEffect(() => {
    let live = true;
    mockCopilot.generateCode(built, fixes).then((c) => live && setCode(c));
    return () => { live = false; };
  }, [built, fixes]);

  useEffect(() => {
    if (!lastCompleted) { setReview(null); return; }
    mockCopilot.review(lastCompleted).then(setReview);
  }, [lastCompleted]);

  useEffect(() => {
    if (!firstRun) { setFirstReview(null); return; }
    mockCopilot.review(firstRun).then(setFirstReview);
  }, [firstRun]);

  useEffect(() => {
    mainRef.current?.scrollTo({ top: 0 });
  }, [step]);

  function goTo(i: number) {
    if (step === 2 && i !== 2) {
      setRecentFixes(new Set());
      setCodeFocus(null);
    }
    setStep(i);
    setMaxStep((m) => Math.max(m, i));
  }

  function complete(i: number, next: number) {
    setDone((d) => new Set(d).add(i));
    goTo(next);
  }

  async function build() {
    const token = ++planToken.current;
    runToken.current++;
    setBuilt(setup);
    setCodeTab(setup.language);
    setFixes(new Set());
    setRecentFixes(new Set());
    setDiffs({});
    setResults({});
    setLastCompleted(null);
    setFirstRun(null);
    setRunning(false);
    setRunningId(null);
    setRequested(false);
    setCodeFocus(null);
    setDone(new Set([0]));
    setMaxStep(1);
    setStep(1);
    setPlanSteps(null);
    setShown(0);
    const res = await mockCopilot.plan(setup);
    setThinking(res.thinking);
    for (let i = 1; i <= res.thinking.length; i++) {
      if (token !== planToken.current) return;
      setShown(i);
      await sleep(420);
    }
    if (token !== planToken.current) return;
    setPlanSteps(res.steps);
  }

  async function runAll() {
    const token = ++runToken.current;
    setRunning(true);
    setResults({});
    const out = await mockCopilot.runScenarios(built, fixes);
    const acc: Record<number, Status> = {};
    for (const { scenario, status } of out) {
      setRunningId(scenario.id);
      await sleep(400);
      if (token !== runToken.current) return;
      acc[scenario.id] = status;
      setResults({ ...acc });
    }
    setRunningId(null);
    setRunning(false);
    setLastCompleted(acc);
    setFirstRun((prev) => prev ?? acc);
    if (countPass(acc) === 8) setDone((d) => new Set(d).add(3));
  }

  async function applyFixes(list: FixId[]) {
    let current = new Set(fixes);
    const newDiffs: Partial<Record<FixId, DiffLine[]>> = {};
    for (const f of list) {
      if (current.has(f)) continue;
      newDiffs[f] = await mockCopilot.applyFix(built, current, f, built.language);
      current = new Set(current).add(f);
    }
    setDiffs((d) => ({ ...d, ...newDiffs }));
    setFixes(current);
    setRecentFixes((r) => new Set([...r, ...list]));
  }

  function runSimulation() {
    complete(2, 3);
    if (!lastCompleted && !running) runAll();
  }

  function viewInCode(id: CheckId, status: Status) {
    const fix = CHECK_FIX[id];
    setCodeFocus(id);
    setRecentFixes(new Set());
    setCodeTab(built.language);
    setFocusMissing(status !== "pass" && !!fix && !fixes.has(fix));
    setStep(2);
  }

  const hasRun = lastCompleted !== null || running;
  const livePassed = hasRun ? countPass(running ? results : lastCompleted) : null;
  const allPass = !!lastCompleted && countPass(lastCompleted) === 8;
  const issuesCaught = firstRun ? 8 - countPass(firstRun) : null;
  const openIssues = lastCompleted ? 8 - countPass(lastCompleted) : 4;
  const unverified = scenarios.some((s) => s.fixId && fixes.has(s.fixId) && lastCompleted && lastCompleted[s.id] !== "pass");

  return (
    <div className="flex h-full min-w-[1280px] flex-col">
      <Header />
      <div className="flex min-h-0 flex-1">
        <Stepper current={step} maxReached={maxStep} done={done} onSelect={goTo} />
        <main className="flex min-w-0 flex-1 flex-col">
          <div className="border-b border-slate-800 px-6 py-3">
            <SummaryStrip
              passed={livePassed}
              firstPassed={firstRun ? countPass(firstRun) : null}
              score={review?.score ?? null}
              firstScore={firstReview?.score ?? null}
              issues={issuesCaught}
              running={running}
            />
          </div>
          <div ref={mainRef} className="flex-1 overflow-y-auto px-6 py-6">
            <div className="mx-auto max-w-5xl">
              {step === 0 && <Describe setup={setup} onChange={setSetup} onBuild={build} />}
              {step === 1 && <Plan setup={built} thinking={thinking} shown={shown} steps={planSteps} onNext={() => complete(1, 2)} />}
              {step === 2 && (
                <Code
                  code={code}
                  tab={codeTab}
                  onTab={setCodeTab}
                  focus={codeFocus}
                  focusMissing={focusMissing}
                  onClearFocus={() => setCodeFocus(null)}
                  flashFixes={recentFixes}
                  fixCount={fixes.size}
                  onRun={runSimulation}
                />
              )}
              {step === 3 && (
                <Simulate
                  scenarios={scenarios}
                  results={results}
                  runningId={runningId}
                  running={running}
                  hasRun={hasRun}
                  fixes={fixes}
                  diffs={diffs}
                  allPass={allPass}
                  onRunAll={runAll}
                  onApplyFix={(f) => applyFixes([f])}
                  onApplyAll={() => applyFixes(scenarios.flatMap((s) => (s.fixId && results[s.id] !== "pass" ? [s.fixId] : [])))}
                  onNext={() => complete(3, 4)}
                />
              )}
              {step === 4 && (
                <Review
                  review={review}
                  firstScore={firstReview?.score ?? null}
                  unverified={unverified}
                  onViewInCode={viewInCode}
                  onBackToSimulate={() => goTo(3)}
                  onNext={() => complete(4, 5)}
                />
              )}
              {step === 5 && (
                <GoLive
                  setup={built}
                  ready={allPass}
                  openIssues={openIssues}
                  score={review?.score ?? null}
                  firstScore={firstReview?.score ?? null}
                  requested={requested}
                  onRequest={() => { setRequested(true); setDone((d) => new Set(d).add(5)); }}
                />
              )}
            </div>
          </div>
        </main>
        <ChatPanel
          open={chatOpen}
          onToggle={() => setChatOpen((o) => !o)}
          context={{ stepName: STEP_NAMES[step], passed: lastCompleted ? countPass(lastCompleted) : null, score: review?.score ?? null, system: built.system }}
        />
      </div>
    </div>
  );
}
