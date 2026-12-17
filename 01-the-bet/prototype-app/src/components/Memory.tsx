import { useEffect, useRef } from "react";
import type { Learning, Memory } from "../types";
import { NETWORK_INTEGRATIONS, pct } from "../mock/memory";
import { Button, Check, Sparkle } from "./ui";

function Brain({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden className={className}>
      <path d="M8 3.5a2.5 2.5 0 0 0-2.5 2.5v.2A2.6 2.6 0 0 0 3.5 8.7a2.6 2.6 0 0 0 .8 1.9 2.7 2.7 0 0 0 1.4 4.4A2.5 2.5 0 0 0 10 16.5V5.6A2.1 2.1 0 0 0 8 3.5ZM12 3.5a2.5 2.5 0 0 1 2.5 2.5v.2a2.6 2.6 0 0 1 2 2.5 2.6 2.6 0 0 1-.8 1.9 2.7 2.7 0 0 1-1.4 4.4A2.5 2.5 0 0 1 10 16.5" />
    </svg>
  );
}

/** Sidebar card: what the Copilot has learned so far. */
export function MemoryCard({ memory, onOpen }: { memory: Memory; onOpen: () => void }) {
  const prefs = memory.prefs.filter((p) => p.on).length;
  const fixes = memory.corrections.length;
  const empty = prefs + fixes === 0;
  return (
    <button
      type="button"
      onClick={onOpen}
      className="lift mb-3 w-full rounded-[14px] bg-white/80 p-3 text-left shadow-[0_0_0_1px_rgb(0_0_0/0.05)]"
    >
      <div className="flex items-center gap-2">
        <span className="flex h-6 w-6 items-center justify-center rounded-[7px] bg-gradient-to-br from-[#5e5ce6] to-[#af52de] text-white"><Brain className="h-3.5 w-3.5" /></span>
        <p className="text-[13px] font-semibold text-ink">Copilot memory</p>
      </div>
      {empty ? (
        <p className="mt-2 text-[11.5px] leading-snug text-ink-3">Learns your payment rules and fixes as you build.</p>
      ) : (
        <div className="mt-2 grid grid-cols-2 gap-2">
          <div>
            <p className="text-[18px] font-semibold leading-none tabular-nums text-ink">{prefs}</p>
            <p className="mt-0.5 text-[10.5px] text-ink-4">preferences</p>
          </div>
          <div>
            <p className="text-[18px] font-semibold leading-none tabular-nums text-ink">{fixes}</p>
            <p className="mt-0.5 text-[10.5px] text-ink-4">learned fixes</p>
          </div>
        </div>
      )}
      <p className="mt-2 text-[11.5px] font-medium text-accent">{empty ? "How it works" : "See what it learned"}</p>
    </button>
  );
}

/** Bottom-center notice each time a loop captures something. */
export function LearnToast({ items }: { items: Learning[] }) {
  return (
    <div aria-live="polite" className="pointer-events-none fixed bottom-6 left-1/2 z-40 flex -translate-x-1/2 flex-col items-center gap-2">
      {items.map((l) => (
        <div key={l.id} className="animate-pop glass flex max-w-[560px] items-center gap-3 rounded-full py-2 pl-2 pr-5 shadow-[0_0_0_1px_rgb(0_0_0/0.06),0_12px_32px_-8px_rgb(0_0_0/0.25)]">
          <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-white ${l.kind === "correction" ? "bg-gradient-to-br from-[#30d158] to-[#30b0c7]" : "bg-gradient-to-br from-[#5e5ce6] to-[#af52de]"}`}>
            <Sparkle className="h-3.5 w-3.5" />
          </span>
          <p className="truncate text-[13px] text-ink">
            <span className="font-semibold">{l.kind === "correction" ? "Learned a fix" : "Learned a preference"}:</span> {l.text}
          </p>
        </div>
      ))}
    </div>
  );
}

/** Full view of both loops, with the user in control of every preference. */
export function MemorySheet({ memory, company, onToggle, onClose }: { memory: Memory; company: string; onToggle: (id: string) => void; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/20 backdrop-blur-[3px]" onClick={onClose}>
      <aside
        role="dialog"
        aria-modal="true"
        aria-labelledby="memory-title"
        onClick={(e) => e.stopPropagation()}
        className="animate-fade-in flex h-full w-[520px] flex-col bg-canvas shadow-[0_0_0_1px_rgb(0_0_0/0.06),-30px_0_80px_-20px_rgb(0_0_0/0.3)]"
      >
        <div className="glass flex items-start justify-between border-b border-hairline px-7 py-5">
          <div>
            <p className="text-gradient text-[13px] font-semibold">Copilot memory · {company}</p>
            <h3 id="memory-title" className="mt-1 text-[26px] font-semibold tracking-[-0.025em] text-ink">What the Copilot learned</h3>
            <p className="mt-1 text-[13.5px] leading-snug text-ink-3">
              {memory.builds === 0 ? "Nothing yet. It starts learning on your first build." : `From ${memory.builds} build${memory.builds === 1 ? "" : "s"}. Every new integration starts from here.`}
            </p>
          </div>
          <Button ref={closeRef} variant="secondary" onClick={onClose}>Done</Button>
        </div>

        <div className="flex-1 space-y-8 overflow-y-auto px-7 py-6">
          <section>
            <div className="flex items-baseline justify-between">
              <h4 className="text-[17px] font-semibold tracking-[-0.015em] text-ink">Your payment profile</h4>
              <span className="text-[12px] text-ink-4">Preference loop</span>
            </div>
            <p className="mt-1 text-[13px] leading-snug text-ink-3">How your company runs payments, picked up from what you connect, describe and fix. Turn anything off and the next build won't use it.</p>
            {memory.prefs.length === 0 ? (
              <p className="mt-3 rounded-[14px] bg-black/[0.035] px-4 py-3 text-[13px] text-ink-4">Your schedule, approval rules and how you handle returns will appear here.</p>
            ) : (
              <div className="card-shadow mt-3 overflow-hidden rounded-[16px] bg-white">
                {memory.prefs.map((p, i) => (
                  <div key={p.id} className={`flex items-center gap-4 px-4 py-3 ${i ? "border-t border-hairline" : ""} ${p.on ? "" : "opacity-55"}`}>
                    <div className="min-w-0 flex-1">
                      <p className="text-[12px] text-ink-4">{p.label}</p>
                      <p className="text-[14px] font-medium text-ink">{p.value}</p>
                      <p className="mt-0.5 text-[11px] text-ink-4">Learned in build {p.build} · {p.source}</p>
                    </div>
                    <button
                      type="button"
                      role="switch"
                      aria-checked={p.on}
                      aria-label={`Use ${p.label}`}
                      onClick={() => onToggle(p.id)}
                      className={`relative h-[26px] w-[44px] shrink-0 rounded-full transition-colors duration-200 ${p.on ? "bg-ok-fill" : "bg-black/15"}`}
                    >
                      <span className={`absolute top-[2px] h-[22px] w-[22px] rounded-full bg-white shadow-[0_2px_4px_rgb(0_0_0/0.2)] transition-all duration-200 ${p.on ? "left-[20px]" : "left-[2px]"}`} />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </section>

          <section>
            <div className="flex items-baseline justify-between">
              <h4 className="text-[17px] font-semibold tracking-[-0.015em] text-ink">Learned fixes</h4>
              <span className="text-[12px] text-ink-4">Correction loop</span>
            </div>
            <p className="mt-1 text-[13px] leading-snug text-ink-3">Every fix you approve is built in from the start next time, so the same problem is never tested twice.</p>
            {memory.corrections.length === 0 ? (
              <p className="mt-3 rounded-[14px] bg-black/[0.035] px-4 py-3 text-[13px] text-ink-4">Fixes you apply on the Test step will appear here.</p>
            ) : (
              <div className="card-shadow mt-3 overflow-hidden rounded-[16px] bg-white">
                {memory.corrections.map((c, i) => (
                  <div key={c.fix} className={`flex items-start gap-3 px-4 py-3 ${i ? "border-t border-hairline" : ""}`}>
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-ok-fill text-white"><Check className="h-3 w-3" /></span>
                    <div className="min-w-0 flex-1">
                      <p className="text-[14px] font-medium text-ink">{c.label}</p>
                      <p className="mt-0.5 text-[11.5px] text-ink-4">From build {c.build} · {pct(c.networkRate)} of integrations on the platform needed this too</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>

          <section className="rounded-[16px] bg-gradient-to-br from-accent/[0.08] to-[#af52de]/[0.07] p-5">
            <p className="text-[14px] font-semibold text-ink">Shared with our scenario library</p>
            <p className="mt-1 text-[13px] leading-snug text-ink-2">
              Fixes, and the payment problem each one prevents, are shared without company names, vendors or amounts. That makes the tests sharper for all {NETWORK_INTEGRATIONS.toLocaleString()} connected integrations. Your preferences stay private to your company.
            </p>
          </section>

          <section className="flex gap-3 rounded-[16px] bg-black/[0.035] p-5">
            <svg viewBox="0 0 20 20" fill="currentColor" className="mt-0.5 h-4 w-4 shrink-0 text-ink-3" aria-hidden><path fillRule="evenodd" d="M10 2a4 4 0 0 0-4 4v2H5a1 1 0 0 0-1 1v8a1 1 0 0 0 1 1h10a1 1 0 0 0 1-1V9a1 1 0 0 0-1-1h-1V6a4 4 0 0 0-4-4Zm2 6V6a2 2 0 1 0-4 0v2h4Z" clipRule="evenodd" /></svg>
            <p className="text-[13px] leading-snug text-ink-2">
              <span className="font-semibold text-ink">The Copilot never learns to skip a safety check.</span> Memory can only add protection. All 8 payment scenarios and the safety review run on every build, whatever it has learned.
            </p>
          </section>
        </div>
      </aside>
    </div>
  );
}
