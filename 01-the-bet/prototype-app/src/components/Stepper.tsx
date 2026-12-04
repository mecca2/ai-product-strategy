import type { ReactNode } from "react";
import { Check } from "./ui";

export const STEP_NAMES = ["Connect", "Describe", "Plan", "Build", "Test", "Review", "Go live"] as const;

interface Props {
  current: number;
  maxReached: number;
  done: ReadonlySet<number>;
  onSelect: (i: number) => void;
  buildNo: number;
  memorySlot?: ReactNode;
}

export function Stepper({ current, maxReached, done, onSelect, buildNo, memorySlot }: Props) {
  return (
    <nav aria-label="Build steps" className="glass flex w-56 shrink-0 flex-col border-r border-hairline px-3 py-5">
      <p className="flex items-center justify-between px-3 pb-2 text-[11px] font-semibold uppercase tracking-[0.06em] text-ink-4">
        Build
        {buildNo > 1 && <span className="rounded-full bg-accent/10 px-2 py-0.5 text-[10.5px] normal-case tracking-normal text-accent">Integration #{buildNo}</span>}
      </p>
      <ol className="space-y-0.5">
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
                className={`flex w-full items-center gap-3 rounded-[10px] px-3 py-2 text-left text-[13.5px] font-medium transition-colors duration-150 ${
                  isCurrent ? "bg-accent text-white shadow-[0_1px_2px_rgb(0_0_0/0.1)]" : reachable ? "text-ink hover:bg-black/[0.05]" : "cursor-not-allowed text-ink-4"
                }`}
              >
                <span
                  className={`flex h-[22px] w-[22px] shrink-0 items-center justify-center rounded-full text-[11px] font-semibold tabular-nums ${
                    isCurrent
                      ? isDone ? "bg-white/25 text-white" : "bg-white text-accent"
                      : isDone
                        ? "bg-ok-fill text-white"
                        : "bg-black/[0.06] text-ink-3"
                  }`}
                >
                  {isDone ? <Check className="h-3 w-3" /> : i + 1}
                </span>
                {name}
              </button>
            </li>
          );
        })}
      </ol>
      <div className="mt-auto">{memorySlot}</div>
      <div className="rounded-[14px] bg-black/[0.035] p-3">
        <div className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-[#ff9f0a] to-[#ff375f] text-[13px] font-semibold text-white">M</span>
          <div className="min-w-0">
            <p className="text-[13px] font-medium text-ink">Maya</p>
            <p className="truncate text-[11px] text-ink-4">Demo persona</p>
          </div>
        </div>
        <p className="mt-2 text-[11.5px] leading-snug text-ink-3">AP manager at a mid-market distributor. Doesn’t write code.</p>
      </div>
    </nav>
  );
}
