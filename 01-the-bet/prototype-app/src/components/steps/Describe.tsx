import type { Detection, Setup } from "../../types";
import { GOAL_EXAMPLES } from "../../mock/data";
import { Button, Card, StepHeader } from "../ui";

interface Props {
  setup: Setup;
  detection: Detection;
  onChange: (s: Setup) => void;
  onBuild: () => void;
}

export function Describe({ setup, detection, onChange, onBuild }: Props) {
  return (
    <div className="animate-fade-in">
      <StepHeader eyebrow="Step 2 · Describe" title="What should happen?">
        Say it the way you'd explain it to a colleague. The Copilot plans it, builds it in {setup.platform}, and tests it against real-world payment problems before anything goes live.
      </StepHeader>
      <Card className="p-7">
        <label htmlFor="goal" className="block px-1 text-[12px] font-medium text-ink-3">In plain English</label>
        <textarea
          id="goal"
          rows={3}
          value={setup.goal}
          onChange={(e) => onChange({ ...setup, goal: e.target.value })}
          className="mt-1.5 w-full resize-none rounded-[14px] bg-black/[0.035] px-4 py-3.5 text-[19px] leading-[1.4] tracking-[-0.02em] text-ink transition-shadow focus:bg-white focus:shadow-[0_0_0_3px_rgb(0_113_227/0.35)] focus:outline-none"
        />
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <span className="px-1 text-[12px] text-ink-4">Try</span>
          {GOAL_EXAMPLES.map((ex) => {
            const active = setup.goal === ex.goal;
            return (
              <button
                key={ex.label}
                type="button"
                onClick={() => onChange({ ...setup, goal: ex.goal, workflow: ex.workflow })}
                aria-pressed={active}
                className={`rounded-full px-3.5 py-1.5 text-[12.5px] font-medium transition-colors ${active ? "bg-accent/10 text-accent" : "bg-black/[0.04] text-ink-2 hover:bg-black/[0.07]"}`}
              >
                {ex.label}
              </button>
            );
          })}
        </div>

        <div className="mt-7 grid grid-cols-3 gap-3">
          {[
            ["Connected to", detection.account, false],
            ["Workflow", setup.workflow, true],
            ["Will be built in", detection.language, true],
          ].map(([k, v, detected]) => (
            <div key={k as string} className="rounded-[14px] bg-black/[0.035] px-4 py-3">
              <p className="flex items-center gap-1.5 text-[12px] text-ink-4">
                {k}
                {detected && <span className="rounded-full bg-accent/10 px-1.5 text-[10.5px] font-semibold text-accent">Detected</span>}
              </p>
              <p className="mt-0.5 truncate text-[15px] font-medium tracking-[-0.01em] text-ink">{v}</p>
            </div>
          ))}
        </div>

        <div className="mt-8 flex items-center justify-between border-t border-hairline pt-6">
          <p className="flex items-center gap-2 text-[12.5px] text-ink-4">
            <span className="h-1.5 w-1.5 rounded-full bg-ok-fill" />
            No coding needed. Your IT team can review everything before it goes live.
          </p>
          <Button onClick={onBuild} disabled={!setup.goal.trim()} className="px-5 py-2.5 text-[14px]">Build it</Button>
        </div>
      </Card>
    </div>
  );
}
