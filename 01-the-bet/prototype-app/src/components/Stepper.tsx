import { Check } from "./ui";

export const STEP_NAMES = ["Describe", "Plan", "Code", "Simulate", "Review", "Go live"] as const;

interface Props {
  current: number;
  maxReached: number;
  done: ReadonlySet<number>;
  onSelect: (i: number) => void;
}

export function Stepper({ current, maxReached, done, onSelect }: Props) {
  return (
    <nav aria-label="Build steps" className="w-52 shrink-0 border-r border-slate-800 bg-slate-950 p-4">
      <ol className="space-y-1">
        {STEP_NAMES.map((name, i) => {
          const isDone = done.has(i);
          const isCurrent = i === current;
          const reachable = i <= maxReached;
          return (
            <li key={name}>
              <button
                type="button"
                disabled={!reachable}
                onClick={() => onSelect(i)}
                aria-current={isCurrent ? "step" : undefined}
                className={`flex w-full items-center gap-3 rounded-lg px-2.5 py-2 text-left text-sm transition-colors ${
                  isCurrent ? "bg-slate-800 text-slate-50" : reachable ? "text-slate-300 hover:bg-slate-900" : "cursor-not-allowed text-slate-500"
                }`}
              >
                <span
                  className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-semibold ${
                    isDone
                      ? "bg-emerald-500 text-slate-950"
                      : isCurrent
                        ? "bg-indigo-600 text-white"
                        : "border border-slate-700 text-slate-400"
                  }`}
                >
                  {isDone ? <Check className="h-3.5 w-3.5" /> : i + 1}
                </span>
                {name}
              </button>
            </li>
          );
        })}
      </ol>
      <p className="mt-6 px-2.5 text-xs leading-relaxed text-slate-400">
        Demo persona: <span className="text-slate-300">Maya</span>, backend developer at a mid-market distributor.
      </p>
    </nav>
  );
}
