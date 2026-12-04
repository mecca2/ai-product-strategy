import { useEffect, useMemo, useRef, useState } from "react";
import type { CheckId, CodeFiles, Detection, DiffLine, FixId, Platform, PlanStep, Setup, Status } from "./types";
import { DEFAULT_SETUP } from "./mock/data";
import { mockCopilot, scenariosFor, type ReviewResult } from "./mock/copilot";
import { Header } from "./components/Header";
import { STEP_NAMES, Stepper } from "./components/Stepper";
import { SummaryStrip } from "./components/SummaryStrip";
import { ChatPanel } from "./components/ChatPanel";
import { Connect } from "./components/steps/Connect";
import { Describe } from "./components/steps/Describe";
import { Plan } from "./components/steps/Plan";
import { Build } from "./components/steps/Build";
import { Simulate } from "./components/steps/Simulate";
import { Review } from "./components/steps/Review";
import { GoLive } from "./components/steps/GoLive";
import { sleep } from "./components/ui";

// Step indexes
const CONNECT = 0, DESCRIBE = 1, PLAN = 2, BUILD = 3, TEST = 4, REVIEW = 5, GO_LIVE = 6;

const CHECK_FIX: Partial<Record<CheckId, FixId>> = {
  idempotent: "idempotency",
  approval: "approval",
  returned: "returned",
  bank: "bankHold",
};

const countPass = (r: Record<number, Status> | null) => (r ? Object.values(r).filter((s) => s === "pass").length : 0);

export default function App() {
  const [step, setStep] = useState(CONNECT);
  const [maxStep, setMaxStep] = useState(CONNECT);
  const [done, setDone] = useState<Set<number>>(new Set());
  const [setup, setSetup] = useState<Setup>(DEFAULT_SETUP);
  const [built, setBuilt] = useState<Setup>(DEFAULT_SETUP);

  // Connect
  const [connectLines, setConnectLines] = useState<string[]>([]);
  const [connectShown, setConnectShown] = useState(0);
  const [detection, setDetection] = useState<Detection | null>(null);

  // Plan
  const [thinking, setThinking] = useState<string[]>([]);
  const [shown, setShown] = useState(0);
  const [planSteps, setPlanSteps] = useState<PlanStep[] | null>(null);

  // Build
  const [code, setCode] = useState<CodeFiles | null>(null);
  const [codeFile, setCodeFile] = useState(0);
  const [codeOpen, setCodeOpen] = useState(false);
  const [codeFocus, setCodeFocus] = useState<CheckId | null>(null);
  const [focusMissing, setFocusMissing] = useState(false);
  const [fixes, setFixes] = useState<Set<FixId>>(new Set());
  const [recentFixes, setRecentFixes] = useState<Set<FixId>>(new Set());
  const [diffs, setDiffs] = useState<Partial<Record<FixId, DiffLine[]>>>({});

  // Test
  const [results, setResults] = useState<Record<number, Status>>({});
  const [lastCompleted, setLastCompleted] = useState<Record<number, Status> | null>(null);
  const [firstRun, setFirstRun] = useState<Record<number, Status> | null>(null);
  const [running, setRunning] = useState(false);
  const [runningId, setRunningId] = useState<number | null>(null);

  // Review + go live
  const [review, setReview] = useState<ReviewResult | null>(null);
  const [firstReview, setFirstReview] = useState<ReviewResult | null>(null);
  const [installLines, setInstallLines] = useState<string[]>([]);
  const [installShown, setInstallShown] = useState(0);
  const [installed, setInstalled] = useState(false);
  const [chatOpen, setChatOpen] = useState(true);

  const connectToken = useRef(0);
  const planToken = useRef(0);
  const runToken = useRef(0);
  const installToken = useRef(0);
  const mainRef = useRef<HTMLDivElement>(null);
  const scenarios = useMemo(() => scenariosFor(built), [built]);

  useEffect(() => {
    if (!detection) { setCode(null); return; }
    let live = true;
    mockCopilot.generateCode(detection, fixes).then((c) => live && setCode(c));
    return () => { live = false; };
  }, [detection, fixes]);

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
    if (step === BUILD && i !== BUILD) {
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

  /** Clears everything that depends on what was built. */
  function resetDownstream() {
    runToken.current++;
    installToken.current++;
    setFixes(new Set());
    setRecentFixes(new Set());
    setDiffs({});
    setResults({});
    setLastCompleted(null);
    setFirstRun(null);
    setRunning(false);
    setRunningId(null);
    setInstallLines([]);
    setInstallShown(0);
    setInstalled(false);
    setCodeFocus(null);
    setCodeOpen(false);
    setCodeFile(0);
  }

  function choosePlatform(p: Platform) {
    if (p === setup.platform) return;
    connectToken.current++;
    planToken.current++;
    resetDownstream();
    setSetup({ ...setup, platform: p });
    setDetection(null);
    setConnectShown(0);
    setPlanSteps(null);
    setDone(new Set());
    setMaxStep(CONNECT);
  }

  async function connect() {
    const token = ++connectToken.current;
    const res = await mockCopilot.detect(setup.platform);
    setConnectLines(res.progress);
    for (let i = 1; i <= res.progress.length; i++) {
      if (token !== connectToken.current) return;
      setConnectShown(i);
      await sleep(420);
    }
    if (token !== connectToken.current) return;
    setDetection(res.detection);
  }

  async function build() {
    if (!detection) return;
    const token = ++planToken.current;
    resetDownstream();
    setBuilt(setup);
    setDone(new Set([CONNECT, DESCRIBE]));
    setMaxStep(PLAN);
    setStep(PLAN);
    setPlanSteps(null);
    setShown(0);
    const res = await mockCopilot.plan(setup, detection);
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
    if (countPass(acc) === 8) setDone((d) => new Set(d).add(TEST));
  }

  async function applyFixes(list: FixId[]) {
    if (!detection) return;
    let current = new Set(fixes);
    const newDiffs: Partial<Record<FixId, DiffLine[]>> = {};
    for (const f of list) {
      if (current.has(f)) continue;
      newDiffs[f] = await mockCopilot.applyFix(detection, current, f);
      current = new Set(current).add(f);
    }
    setDiffs((d) => ({ ...d, ...newDiffs }));
    setFixes(current);
    setRecentFixes((r) => new Set([...r, ...list]));
  }

  function installSandboxAndTest() {
    complete(BUILD, TEST);
    if (!lastCompleted && !running) runAll();
  }

  async function installProduction() {
    if (!detection) return;
    const token = ++installToken.current;
    const lines = await mockCopilot.install(detection, "production");
    setInstallLines(lines);
    for (let i = 1; i <= lines.length; i++) {
      if (token !== installToken.current) return;
      setInstallShown(i);
      await sleep(380);
    }
    if (token !== installToken.current) return;
    setInstalled(true);
    setDone((d) => new Set(d).add(GO_LIVE));
  }

  function viewInCode(id: CheckId, status: Status) {
    const fix = CHECK_FIX[id];
    const fileIdx = code?.findIndex((f) => f.lines.some((l) => l.tags.includes(id))) ?? -1;
    if (fileIdx >= 0) setCodeFile(fileIdx);
    setCodeFocus(id);
    setRecentFixes(new Set());
    setFocusMissing(status !== "pass" && !!fix && !fixes.has(fix));
    setCodeOpen(true);
    setStep(BUILD);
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
        <main className="aurora flex min-w-0 flex-1 flex-col">
          <div className="px-8 pt-6">
            <SummaryStrip
              passed={livePassed}
              firstPassed={firstRun ? countPass(firstRun) : null}
              score={review?.score ?? null}
              firstScore={firstReview?.score ?? null}
              issues={issuesCaught}
              running={running}
            />
          </div>
          <div ref={mainRef} className="flex-1 overflow-y-auto px-8 pb-16 pt-10">
            <div className="mx-auto max-w-5xl">
              {step === CONNECT && (
                <Connect
                  platform={setup.platform}
                  onPlatform={choosePlatform}
                  progress={connectLines}
                  shown={connectShown}
                  connecting={connectShown > 0 && !detection}
                  detection={detection}
                  onConnect={connect}
                  onNext={() => complete(CONNECT, DESCRIBE)}
                />
              )}
              {step === DESCRIBE && detection && <Describe setup={setup} detection={detection} onChange={setSetup} onBuild={build} />}
              {step === PLAN && <Plan setup={built} thinking={thinking} shown={shown} steps={planSteps} onNext={() => complete(PLAN, BUILD)} />}
              {step === BUILD && detection && (
                <Build
                  detection={detection}
                  code={code}
                  file={codeFile}
                  onFile={setCodeFile}
                  codeOpen={codeOpen}
                  onCodeOpen={setCodeOpen}
                  focus={codeFocus}
                  focusMissing={focusMissing}
                  onClearFocus={() => setCodeFocus(null)}
                  flashFixes={recentFixes}
                  fixCount={fixes.size}
                  onInstall={installSandboxAndTest}
                />
              )}
              {step === TEST && (
                <Simulate
                  platform={built.platform}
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
                  onNext={() => complete(TEST, REVIEW)}
                />
              )}
              {step === REVIEW && (
                <Review
                  review={review}
                  firstScore={firstReview?.score ?? null}
                  unverified={unverified}
                  onViewInCode={viewInCode}
                  onBackToSimulate={() => goTo(TEST)}
                  onNext={() => complete(REVIEW, GO_LIVE)}
                />
              )}
              {step === GO_LIVE && detection && (
                <GoLive
                  setup={built}
                  detection={detection}
                  ready={allPass}
                  openIssues={openIssues}
                  score={review?.score ?? null}
                  firstScore={firstReview?.score ?? null}
                  installLines={installLines}
                  installShown={installShown}
                  installed={installed}
                  onInstall={installProduction}
                />
              )}
            </div>
          </div>
        </main>
        <ChatPanel
          open={chatOpen}
          onToggle={() => setChatOpen((o) => !o)}
          context={{
            stepName: STEP_NAMES[step],
            passed: lastCompleted ? countPass(lastCompleted) : null,
            score: review?.score ?? null,
            platform: setup.platform,
            detection,
          }}
        />
      </div>
    </div>
  );
}
