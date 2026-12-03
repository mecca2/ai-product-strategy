import type { Setup } from "../../types";
import { EXPERIENCE, GOAL_EXAMPLES, LANGUAGES, SYSTEMS, WORKFLOWS } from "../../mock/data";
import { Button, Card, StepHeader } from "../ui";

function Select<T extends string>({ id, label, value, options, onChange }: { id: string; label: string; value: T; options: T[]; onChange: (v: T) => void }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-slate-200">{label}</label>
      <select
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value as T)}
        className="w-full rounded-md border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-slate-100 focus:border-indigo-400 focus:outline-none"
      >
        {options.map((o) => <option key={o}>{o}</option>)}
      </select>
    </div>
  );
}

export function Describe({ setup, onChange, onBuild }: { setup: Setup; onChange: (s: Setup) => void; onBuild: () => void }) {
  const set = <K extends keyof Setup>(k: K) => (v: Setup[K]) => onChange({ ...setup, [k]: v });
  return (
    <div className="animate-fade-in">
      <StepHeader eyebrow="Step 1 · Describe" title="What do you want your integration to do?">
        Describe the payment workflow in plain English. The Copilot plans it, writes the code, and tests it against real-world payment failures before you go live.
      </StepHeader>
      <Card className="p-5">
        <div className="grid grid-cols-4 gap-4">
          <Select id="lang" label="Language" value={setup.language} options={LANGUAGES} onChange={set("language")} />
          <Select id="system" label="System being connected" value={setup.system} options={SYSTEMS} onChange={set("system")} />
          <Select id="workflow" label="Workflow type" value={setup.workflow} options={WORKFLOWS} onChange={set("workflow")} />
          <Select id="exp" label="BILL API experience" value={setup.experience} options={EXPERIENCE} onChange={set("experience")} />
        </div>
        <div className="mt-5">
          <label htmlFor="goal" className="mb-1.5 block text-sm font-medium text-slate-200">Goal</label>
          <textarea
            id="goal"
            rows={3}
            value={setup.goal}
            onChange={(e) => set("goal")(e.target.value)}
            className="w-full resize-none rounded-md border border-slate-700 bg-slate-950 px-3 py-2.5 text-[15px] leading-relaxed text-slate-100 focus:border-indigo-400 focus:outline-none"
          />
          <div className="mt-2 flex flex-wrap items-center gap-2">
            <span className="text-xs text-slate-400">Examples:</span>
            {GOAL_EXAMPLES.map((ex) => (
              <button
                key={ex.label}
                type="button"
                onClick={() => onChange({ ...setup, goal: ex.goal, workflow: ex.workflow })}
                className="rounded-full border border-slate-700 px-3 py-1 text-xs text-slate-200 hover:border-indigo-400 hover:text-white"
              >
                {ex.label}
              </button>
            ))}
          </div>
        </div>
        <div className="mt-6 flex items-center justify-between border-t border-slate-800 pt-5">
          <p className="text-xs text-slate-400">Runs in the BILL sandbox. Nothing here moves real money.</p>
          <Button onClick={onBuild} disabled={!setup.goal.trim()}>Build it →</Button>
        </div>
      </Card>
    </div>
  );
}
