import type { ComponentProps, ReactNode } from "react";
import type { Status } from "../types";

export function Button({ variant = "primary", className = "", ...props }: ComponentProps<"button"> & { variant?: "primary" | "secondary" | "ghost" }) {
  const styles = {
    primary: "bg-indigo-600 text-white hover:bg-indigo-500 disabled:bg-slate-800 disabled:text-slate-400",
    secondary: "border border-slate-700 bg-slate-800/60 text-slate-100 hover:bg-slate-800 disabled:text-slate-500",
    ghost: "text-indigo-300 hover:text-indigo-200 hover:underline",
  }[variant];
  return (
    <button
      {...props}
      className={`inline-flex items-center gap-2 rounded-md px-3.5 py-2 text-sm font-medium transition-colors disabled:cursor-not-allowed ${styles} ${className}`}
    />
  );
}

export function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`rounded-xl border border-slate-800 bg-slate-900 ${className}`}>{children}</div>;
}

export function StepHeader({ eyebrow, title, children }: { eyebrow: string; title: string; children?: ReactNode }) {
  return (
    <div className="mb-5">
      <p className="text-xs font-semibold uppercase tracking-wider text-indigo-300">{eyebrow}</p>
      <h2 className="mt-1 text-xl font-semibold text-slate-50">{title}</h2>
      {children && <p className="mt-1.5 max-w-2xl text-sm text-slate-300">{children}</p>}
    </div>
  );
}

const STATUS_STYLES: Record<Status | "pending" | "running" | "fixed", string> = {
  pass: "bg-emerald-500/15 text-emerald-300 ring-emerald-500/30",
  warn: "bg-amber-500/15 text-amber-300 ring-amber-500/30",
  fail: "bg-red-500/15 text-red-300 ring-red-500/30",
  pending: "bg-slate-800 text-slate-400 ring-slate-700",
  running: "bg-indigo-500/15 text-indigo-200 ring-indigo-500/30",
  fixed: "bg-sky-500/15 text-sky-200 ring-sky-500/30",
};
const STATUS_LABEL = { pass: "Pass", warn: "Warn", fail: "Fail", pending: "Not run", running: "Running…", fixed: "Fix applied" };

export function StatusPill({ status }: { status: keyof typeof STATUS_STYLES }) {
  return (
    <span className={`inline-flex min-w-[76px] justify-center rounded-full px-2 py-0.5 text-xs font-semibold ring-1 ${STATUS_STYLES[status]}`}>
      {STATUS_LABEL[status]}
    </span>
  );
}

export function MovesMoneyTag() {
  return <span className="rounded bg-amber-500/15 px-1.5 py-0.5 text-xs font-semibold text-amber-300 ring-1 ring-amber-500/30">Moves money</span>;
}

export function ReadOnlyTag() {
  return <span className="rounded bg-slate-800 px-1.5 py-0.5 text-xs font-medium text-slate-300 ring-1 ring-slate-700">Read-only</span>;
}

export function Check({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden className={className}>
      <path fillRule="evenodd" d="M16.7 5.3a1 1 0 0 1 0 1.4l-8 8a1 1 0 0 1-1.4 0l-4-4a1 1 0 1 1 1.4-1.4L8 12.6l7.3-7.3a1 1 0 0 1 1.4 0Z" clipRule="evenodd" />
    </svg>
  );
}

export const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));
