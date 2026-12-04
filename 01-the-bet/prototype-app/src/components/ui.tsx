import type { ComponentProps, ReactNode } from "react";
import type { Status } from "../types";

export function Button({ variant = "primary", className = "", ...props }: ComponentProps<"button"> & { variant?: "primary" | "secondary" | "ghost" }) {
  const styles = {
    primary:
      "bg-accent text-white shadow-[0_1px_2px_rgb(0_0_0/0.12),inset_0_1px_0_rgb(255_255_255/0.18)] hover:bg-accent-hover active:scale-[0.98] disabled:bg-black/[0.06] disabled:text-ink-4 disabled:shadow-none",
    secondary: "bg-black/[0.05] text-ink hover:bg-black/[0.08] active:scale-[0.98] disabled:text-ink-4",
    ghost: "text-accent hover:bg-accent/[0.08]",
  }[variant];
  return (
    <button
      {...props}
      className={`inline-flex items-center justify-center gap-1.5 rounded-full px-4 py-2 text-[13px] font-medium tracking-[-0.01em] transition-all duration-150 disabled:cursor-not-allowed disabled:active:scale-100 ${styles} ${className}`}
    />
  );
}

export function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`card-shadow rounded-[20px] bg-white ${className}`}>{children}</div>;
}

export function StepHeader({ eyebrow, title, children }: { eyebrow: string; title: string; children?: ReactNode }) {
  return (
    <div className="mb-8">
      <p className="text-gradient text-[13px] font-semibold tracking-[-0.01em]">{eyebrow}</p>
      <h2 className="mt-1.5 text-[34px] font-semibold leading-[1.12] tracking-[-0.025em] text-ink">{title}</h2>
      {children && <p className="mt-3 max-w-2xl text-[17px] leading-[1.47] tracking-[-0.015em] text-ink-3">{children}</p>}
    </div>
  );
}

const STATUS_STYLES: Record<Status | "pending" | "running" | "fixed", { cls: string; dot: string }> = {
  pass: { cls: "bg-ok-fill/12 text-ok", dot: "bg-ok-fill" },
  warn: { cls: "bg-caution-fill/15 text-caution", dot: "bg-caution-fill" },
  fail: { cls: "bg-danger-fill/12 text-danger", dot: "bg-danger-fill" },
  pending: { cls: "bg-black/[0.05] text-ink-4", dot: "bg-ink-4/60" },
  running: { cls: "bg-accent/10 text-accent", dot: "bg-accent animate-pulse" },
  fixed: { cls: "bg-indigo-apple/10 text-indigo-apple", dot: "bg-indigo-apple" },
};
const STATUS_LABEL = { pass: "Pass", warn: "Warning", fail: "Fail", pending: "Not run", running: "Running", fixed: "Fix applied" };

export function StatusPill({ status }: { status: keyof typeof STATUS_STYLES }) {
  const s = STATUS_STYLES[status];
  return (
    <span className={`inline-flex min-w-[88px] items-center justify-center gap-1.5 rounded-full px-2.5 py-1 text-[12px] font-medium ${s.cls}`}>
      <span className={`h-1.5 w-1.5 rounded-full ${s.dot}`} />
      {STATUS_LABEL[status]}
    </span>
  );
}

export function MovesMoneyTag() {
  return <span className="rounded-full bg-caution-fill/15 px-2 py-0.5 text-[11px] font-semibold text-caution">Moves money</span>;
}

export function ReadOnlyTag() {
  return <span className="rounded-full bg-black/[0.05] px-2 py-0.5 text-[11px] font-medium text-ink-3">Read-only</span>;
}

export function Segmented<T extends string>({ label, options, value, onChange }: { label: string; options: readonly T[]; value: T; onChange: (v: T) => void }) {
  return (
    <div role="tablist" aria-label={label} className="inline-flex rounded-[10px] bg-black/[0.06] p-[3px]">
      {options.map((o) => (
        <button
          key={o}
          role="tab"
          type="button"
          aria-selected={value === o}
          onClick={() => onChange(o)}
          className={`rounded-[8px] px-3.5 py-1 text-[13px] font-medium transition-all duration-200 ${
            value === o ? "bg-white text-ink shadow-[0_1px_3px_rgb(0_0_0/0.12),0_0_0_0.5px_rgb(0_0_0/0.04)]" : "text-ink-3 hover:text-ink"
          }`}
        >
          {o}
        </button>
      ))}
    </div>
  );
}

/** macOS-style window chrome for code surfaces */
export function CodeWindow({ title, children, className = "" }: { title?: string; children: ReactNode; className?: string }) {
  return (
    <div className={`overflow-hidden rounded-[16px] bg-code shadow-[0_0_0_1px_rgb(0_0_0/0.2),0_20px_50px_-12px_rgb(0_0_0/0.35)] ${className}`}>
      <div className="flex h-9 items-center gap-2 border-b border-white/[0.06] bg-white/[0.03] px-3.5">
        <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
        <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
        <span className="h-3 w-3 rounded-full bg-[#28c840]" />
        {title && <span className="ml-2 font-mono text-[11.5px] text-white/45">{title}</span>}
      </div>
      {children}
    </div>
  );
}

export function Check({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden className={className}>
      <path fillRule="evenodd" d="M16.7 5.3a1 1 0 0 1 0 1.4l-8 8a1 1 0 0 1-1.4 0l-4-4a1 1 0 1 1 1.4-1.4L8 12.6l7.3-7.3a1 1 0 0 1 1.4 0Z" clipRule="evenodd" />
    </svg>
  );
}

export function Chevron({ className = "h-3.5 w-3.5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden className={className}>
      <path d="M7.5 4.5 13 10l-5.5 5.5" />
    </svg>
  );
}

export function Sparkle({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={className}>
      <path d="M12 2.5c.4 0 .7.3.8.6l1.2 4.1a4 4 0 0 0 2.8 2.8l4.1 1.2a.8.8 0 0 1 0 1.6l-4.1 1.2a4 4 0 0 0-2.8 2.8l-1.2 4.1a.8.8 0 0 1-1.6 0l-1.2-4.1a4 4 0 0 0-2.8-2.8l-4.1-1.2a.8.8 0 0 1 0-1.6l4.1-1.2a4 4 0 0 0 2.8-2.8l1.2-4.1c.1-.3.4-.6.8-.6Z" />
    </svg>
  );
}

/** Live checklist: finished lines get a green check, the active line shimmers. */
export function ProgressList({ lines, shown, complete = false, className = "" }: { lines: string[]; shown: number; complete?: boolean; className?: string }) {
  return (
    <ul className={`space-y-2 text-[13.5px] ${className}`} aria-live="polite">
      {lines.slice(0, shown).map((line, i) => {
        const done = complete || i < shown - 1;
        return (
          <li key={line} className="animate-fade-in flex items-center gap-3">
            <span className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full transition-colors ${done ? "bg-ok-fill text-white" : "bg-accent/10"}`}>
              {done ? <Check className="h-3 w-3" /> : <span className="h-2 w-2 animate-pulse rounded-full bg-accent" />}
            </span>
            <span className={done ? "text-ink-2" : "shimmer font-medium"}>{line}</span>
          </li>
        );
      })}
    </ul>
  );
}

export const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));
