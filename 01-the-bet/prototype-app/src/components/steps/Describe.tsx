import type { Preference, Setup } from "../../types";
import { GOAL_EXAMPLES, OWNER, appName } from "../../mock/data";
import { Button, Card, StepHeader } from "../ui";

interface Props {
  setup: Setup;
  /** Learned preferences from earlier builds (empty on the first build). */
  profile: Preference[];
  remembered: number;
  onChange: (s: Setup) => void;
  onBuild: () => void;
  onOpenMemory: () => void;
}

export function Describe({ setup, profile, remembered, onChange, onBuild, onOpenMemory }: Props) {
  const active = profile.filter((p) => p.on);
  return (
    <div className="animate-fade-in">
      <StepHeader eyebrow="Step 2 · Describe" title="What should happen?">
        Say it the way you'd explain it to a coworker. The Copilot turns it into a payment plan for {appName(setup.platform)}.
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

        {profile.length > 0 && (
          <div className="mt-7 rounded-[16px] bg-gradient-to-br from-indigo-apple/[0.08] to-[#af52de]/[0.06] p-5">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-[15px] font-semibold tracking-[-0.01em] text-ink">Starting from what the Copilot learned</p>
                <p className="mt-0.5 text-[13px] text-ink-3">
                  {active.length} preference{active.length === 1 ? "" : "s"} from your payment profile, and {remembered} protection{remembered === 1 ? "" : "s"} already on. You don't need to repeat any of it.
                </p>
              </div>
              <button type="button" onClick={onOpenMemory} className="shrink-0 rounded-full px-3 py-1 text-[12.5px] font-medium text-accent hover:bg-accent/[0.08]">Edit</button>
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              {active.map((p) => (
                <span key={p.id} className="rounded-full bg-white/80 px-3 py-1 text-[12px] text-ink-2 shadow-[0_0_0_1px_rgb(0_0_0/0.05)]">
                  <span className="text-ink-4">{p.label}:</span> {p.value}
                </span>
              ))}
            </div>
          </div>
        )}

        <div className="mt-8 flex items-center justify-between border-t border-hairline pt-6">
          <p className="flex items-center gap-2 text-[12.5px] text-ink-4">
            <span className="h-1.5 w-1.5 rounded-full bg-ok-fill" />
            No coding needed. {OWNER} approves it before any money moves.
          </p>
          <Button onClick={onBuild} disabled={!setup.goal.trim()} className="px-5 py-2.5 text-[14px]">Make a plan</Button>
        </div>
      </Card>
    </div>
  );
}
