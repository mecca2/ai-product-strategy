import { useEffect, useMemo, useRef, useState } from "react";
import type { AccessState, Detection, FixId, Learning, Limits, LiveState, Memory, Place as PlaceMode, Platform, PlanStep, Preference, Setup, Status } from "./types";
import { EMPTY_MEMORY, SUGGEST_ONLY, correctionFor, learnFromSetup, mergePrefs, prefFor } from "./mock/memory";
import { LearnToast, MemoryCard, MemorySheet } from "./components/Memory";
import { DEFAULT_SETUP, SCENARIOS } from "./mock/data";
import { mockCopilot, scenariosFor, type ReviewResult } from "./mock/copilot";
import { Header } from "./components/Header";
import { STEP_NAMES, Stepper } from "./components/Stepper";
import { SummaryStrip } from "./components/SummaryStrip";
import { ChatPanel } from "./components/ChatPanel";
import { Connect } from "./components/steps/Connect";
import { Describe } from "./components/steps/Describe";
import { Plan } from "./components/steps/Plan";
import { Place } from "./components/steps/Place";
import { Simulate } from "./components/steps/Simulate";
import { Review } from "./components/steps/Review";
import { GoLive } from "./components/steps/GoLive";
import { LaunchPlan } from "./components/LaunchPlan";
import { sleep } from "./components/ui";

// Step indexes
const CONNECT = 0, DESCRIBE = 1, PLAN = 2, ADD = 3, TEST = 4, REVIEW = 5, GO_LIVE = 6;

const TOTAL = SCENARIOS.length;

const DEFAULT_LIMITS: Limits = { perPayment: 25000, perWeek: 75000 };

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

  // Add it
  const [place, setPlace] = useState<PlaceMode | null>(null);
  const [placeReady, setPlaceReady] = useState(false);
  const [fixes, setFixes] = useState<Set<FixId>>(new Set());

  // Test
  const [results, setResults] = useState<Record<number, Status>>({});
  const [lastCompleted, setLastCompleted] = useState<Record<number, Status> | null>(null);
  const [firstRun, setFirstRun] = useState<Record<number, Status> | null>(null);
  const [running, setRunning] = useState(false);
  const [runningId, setRunningId] = useState<number | null>(null);

  // Review + go live
  const [review, setReview] = useState<ReviewResult | null>(null);
  const [firstReview, setFirstReview] = useState<ReviewResult | null>(null);
  const [access, setAccess] = useState<AccessState>("none");
  const [planOpen, setPlanOpen] = useState(false);
  const [limits, setLimits] = useState<Limits>(DEFAULT_LIMITS);
  const [live, setLive] = useState<LiveState>("off");
  const [turnOnLines, setTurnOnLines] = useState<string[]>([]);
  const [turnOnShown, setTurnOnShown] = useState(0);
  const [chatOpen, setChatOpen] = useState(true);

  // Learning loops: memory outlives a single build
  const [memory, setMemory] = useState<Memory>(EMPTY_MEMORY);
  const [buildNo, setBuildNo] = useState(1);
  const [preApplied, setPreApplied] = useState<Set<FixId>>(new Set());
  const [learnings, setLearnings] = useState<Learning[]>([]);
  const [memoryOpen, setMemoryOpen] = useState(false);
  const learnId = useRef(0);

  const connectToken = useRef(0);
  const planToken = useRef(0);
  const runToken = useRef(0);
  const installToken = useRef(0);
  const mainRef = useRef<HTMLDivElement>(null);
  const scenarios = useMemo(() => scenariosFor(built), [built]);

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
    setStep(i);
    setMaxStep((m) => Math.max(m, i));
  }

  function complete(i: number, next: number) {
    setDone((d) => new Set(d).add(i));
    goTo(next);
  }

  /** Shows a "Copilot learned…" notice for a few seconds. */
  function announce(kind: Learning["kind"], text: string) {
    const id = ++learnId.current;
    setLearnings((l) => [...l.slice(-2), { id, kind, text }]);
    window.setTimeout(() => setLearnings((l) => l.filter((x) => x.id !== id)), 3800);
  }

  function rememberPrefs(add: Preference[]) {
    const known = new Set(memory.prefs.map((p) => p.id));
    const fresh = add.filter((p) => !known.has(p.id));
    if (!fresh.length) return;
    setMemory((m) => ({ ...m, prefs: mergePrefs(m.prefs, fresh) }));
    fresh.forEach((p, i) => window.setTimeout(() => announce("preference", `${p.label}: ${p.value}`), i * 450));
  }

  /** Clears everything that depends on what was built. */
  function resetDownstream() {
    runToken.current++;
    installToken.current++;
    setPlace(null);
    setPlaceReady(false);
    setFixes(new Set());
    setResults({});
    setLastCompleted(null);
    setFirstRun(null);
    setRunning(false);
    setRunningId(null);
    setAccess("none");
    setPlanOpen(false);
    setLimits(DEFAULT_LIMITS);
    setLive("off");
    setTurnOnLines([]);
    setTurnOnShown(0);
    setPreApplied(new Set());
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
    // Fixes that depend on how the software works are asked about again, not built in
    const remembered = memory.corrections.map((c) => c.fix).filter((f) => !SUGGEST_ONLY.has(f));
    setFixes(new Set(remembered));
    setPreApplied(new Set(remembered));
    setBuildNo(memory.builds + 1);
    rememberPrefs(learnFromSetup(setup, detection, memory.builds + 1));
    setBuilt(setup);
    setDone(new Set([CONNECT, DESCRIBE]));
    setMaxStep(PLAN);
    setStep(PLAN);
    setPlanSteps(null);
    setShown(0);
    const res = await mockCopilot.plan(setup, detection);
    const activePrefs = memory.prefs.filter((p) => p.on).length;
    if (memory.builds > 0) {
      res.thinking.splice(1, 0, `Remembering ${activePrefs} things about how you pay…`, `Turning on ${remembered.length} protections from last time…`);
    }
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
    if (countPass(acc) === TOTAL) setDone((d) => new Set(d).add(TEST));
  }

  function applyFixes(list: FixId[]) {
    const fresh = list.filter((f) => !fixes.has(f));
    setFixes((s) => new Set([...s, ...fresh]));
    const learned = fresh.filter((f) => !memory.corrections.some((c) => c.fix === f));
    if (!learned.length) return;
    setMemory((m) => ({ ...m, corrections: [...m.corrections, ...learned.map((f) => correctionFor(f, buildNo))] }));
    learned.forEach((f, i) => window.setTimeout(() => announce("correction", correctionFor(f, buildNo).label), i * 450));
    rememberPrefs(learned.flatMap((f) => prefFor(f, buildNo) ?? []));
  }

  function startTests() {
    complete(ADD, TEST);
    if (!lastCompleted && !running) runAll();
  }

  /** Live payments start with a small trial run, only after the tests pass and the owner approves. */
  async function turnOn() {
    if (!detection || access !== "approved" || !ready) return;
    const token = ++installToken.current;
    const lines = await mockCopilot.turnOn(detection);
    setTurnOnLines(lines);
    for (let i = 1; i <= lines.length; i++) {
      if (token !== installToken.current) return;
      setTurnOnShown(i);
      await sleep(420);
    }
    if (token === installToken.current) setLive("trial");
  }

  function confirmTrial() {
    setLive("full");
    setDone((d) => new Set(d).add(GO_LIVE));
    setMemory((m) => ({ ...m, builds: Math.max(m.builds, buildNo) }));
    mainRef.current?.scrollTo({ top: 0 });
  }

  /** Start the next integration: everything resets except what the Copilot learned. */
  function startNextBuild(platform: Platform) {
    connectToken.current++;
    planToken.current++;
    resetDownstream();
    setBuildNo(memory.builds + 1);
    setSetup({ ...setup, platform });
    setDetection(null);
    setConnectShown(0);
    setPlanSteps(null);
    setDone(new Set());
    setMaxStep(CONNECT);
    setStep(CONNECT);
  }

  function togglePref(id: string) {
    setMemory((m) => ({ ...m, prefs: m.prefs.map((p) => (p.id === id ? { ...p, on: !p.on } : p)) }));
  }

  const hasRun = lastCompleted !== null || running;
  const livePassed = hasRun ? countPass(running ? results : lastCompleted) : null;
  const allPass = !!lastCompleted && countPass(lastCompleted) === TOTAL;
  const ready = allPass && !running && placeReady;
  const issuesCaught = firstRun ? TOTAL - countPass(firstRun) : null;
  const profile = memory.builds > 0 ? memory.prefs.filter((p) => p.on) : [];
  const openIssues = lastCompleted ? TOTAL - countPass(lastCompleted) : null;
  const unverified = scenarios.some((s) => s.fixId && fixes.has(s.fixId) && lastCompleted && lastCompleted[s.id] !== "pass");

  return (
    <div className="flex h-full min-w-[1280px] flex-col">
      <Header />
      <div className="flex min-h-0 flex-1">
        <Stepper
          current={step}
          maxReached={maxStep}
          done={done}
          onSelect={goTo}
          buildNo={buildNo}
          memorySlot={<MemoryCard memory={memory} onOpen={() => setMemoryOpen(true)} />}
        />
        <main className="aurora flex min-w-0 flex-1 flex-col">
          <div className="px-8 pt-6">
            <SummaryStrip
              total={TOTAL}
              passed={livePassed}
              firstPassed={firstRun ? countPass(firstRun) : null}
              score={review?.score ?? null}
              firstScore={firstReview?.score ?? null}
              issues={issuesCaught}
              prevented={preApplied.size}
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
              {step === DESCRIBE && detection && <Describe setup={setup} profile={memory.builds > 0 ? memory.prefs : []} remembered={memory.corrections.filter((c) => !SUGGEST_ONLY.has(c.fix)).length} onChange={setSetup} onBuild={build} onOpenMemory={() => setMemoryOpen(true)} />}
              {step === PLAN && <Plan setup={built} thinking={thinking} shown={shown} steps={planSteps} profile={profile} onNext={() => complete(PLAN, ADD)} />}
              {step === ADD && detection && (
                <Place
                  key={built.platform}
                  detection={detection}
                  place={place}
                  ready={placeReady}
                  preApplied={preApplied.size}
                  onPlace={(m) => { setPlace(m); setPlaceReady(m === "hosted"); if (live === "off") setAccess("none"); }}
                  onReady={() => setPlaceReady(true)}
                  onNext={startTests}
                />
              )}
              {step === TEST && (
                <Simulate
                  platform={built.platform}
                  remembered={new Set(memory.corrections.filter((c) => c.build < buildNo).map((c) => c.fix))}
                  scenarios={scenarios}
                  results={results}
                  runningId={runningId}
                  running={running}
                  hasRun={hasRun}
                  fixes={fixes}
                  preApplied={preApplied}
                  allPass={allPass}
                  onRunAll={runAll}
                  onApplyFix={(f) => applyFixes([f])}
                  onApplyAll={() => applyFixes(scenarios.flatMap((s) => (s.fixId && !s.unsure && results[s.id] !== "pass" ? [s.fixId] : [])))}
                  onNext={() => complete(TEST, REVIEW)}
                />
              )}
              {step === REVIEW && (
                <Review
                  review={review}
                  firstScore={firstReview?.score ?? null}
                  unverified={unverified}
                  onOpenPlan={() => setPlanOpen(true)}
                  onBackToSimulate={() => goTo(TEST)}
                  onNext={() => complete(REVIEW, GO_LIVE)}
                />
              )}
              {step === GO_LIVE && detection && (
                <GoLive
                  setup={built}
                  detection={detection}
                  ready={ready}
                  total={TOTAL}
                  openIssues={openIssues}
                  score={review?.score ?? null}
                  access={access}
                  limits={limits}
                  live={live}
                  turnOnLines={turnOnLines}
                  turnOnShown={turnOnShown}
                  memory={memory}
                  onRequest={() => setAccess("requested")}
                  onApprove={(l) => { setLimits(l); setAccess("approved"); }}
                  onTurnOn={turnOn}
                  onConfirmTrial={confirmTrial}
                  onOpenPlan={() => setPlanOpen(true)}
                  onNextBuild={startNextBuild}
                  onOpenMemory={() => setMemoryOpen(true)}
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
            memory,
          }}
        />
      </div>
      {planOpen && detection && (
        <LaunchPlan setup={built} detection={detection} scenarios={scenarios} results={lastCompleted ?? {}} fixes={fixes} score={review?.score ?? null} access={access} limits={limits} place={place} onClose={() => setPlanOpen(false)} />
      )}
      <LearnToast items={learnings} />
      {memoryOpen && <MemorySheet memory={memory} company="Ridgeline Distribution" onToggle={togglePref} onClose={() => setMemoryOpen(false)} />}
    </div>
  );
}
