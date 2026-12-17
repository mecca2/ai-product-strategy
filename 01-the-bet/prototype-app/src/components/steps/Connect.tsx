import type { AppKind, Detection, Platform } from "../../types";
import { SOFTWARE_SUGGESTIONS, appName } from "../../mock/data";
import { Button, Card, MovesMoneyTag, ProgressList, StepHeader } from "../ui";

interface Props {
  platform: Platform;
  onPlatform: (p: Platform) => void;
  progress: string[];
  shown: number;
  connecting: boolean;
  detection: Detection | null;
  onConnect: () => void;
  onNext: () => void;
}

const WAYS: { title: string; body: string; example: string }[] = [
  { title: "Built into popular software", body: "We have a ready-made connector. An admin turns it on, and payments appear inside the software.", example: "QuickBooks Online, NetSuite, Sage Intacct" },
  { title: "Added to any other software", body: "We give you a payment widget and show you where to put it: a page, a tab or a link.", example: "Procore, ServiceTitan, most business apps" },
  { title: "Added to your own app", body: "The same widget goes into software built just for you. One small snippet, added once.", example: "Custom portals and internal tools" },
];

const KIND: Record<AppKind, { label: string; title: string }> = {
  connector: { label: "Ready-made connector", title: "Good news: this one is ready to go" },
  widget: { label: "Payment widget", title: "You can add payments with our widget" },
  own: { label: "Payment widget", title: "You can add payments to your own app" },
};

export function Connect({ platform, onPlatform, progress, shown, connecting, detection, onConnect, onNext }: Props) {
  const name = platform.trim();
  return (
    <div className="animate-fade-in">
      <StepHeader eyebrow="Step 1 · Connect" title="Where do you want to pay bills?">
        Pick the software you already work in. The Copilot adds payments there, so you can stop jumping between systems.
      </StepHeader>

      <Card className="p-7">
        <form onSubmit={(e) => { e.preventDefault(); if (name && !connecting && !detection) onConnect(); }}>
          <label htmlFor="software" className="block px-1 text-[12px] font-medium text-ink-3">Your software</label>
          <div className="mt-1.5 flex items-center gap-3">
            <input
              id="software"
              value={platform}
              disabled={connecting}
              onChange={(e) => onPlatform(e.target.value)}
              placeholder="QuickBooks, Procore, our own app…"
              autoComplete="off"
              className="h-12 min-w-0 flex-1 rounded-[14px] bg-black/[0.04] px-4 text-[17px] tracking-[-0.015em] text-ink transition-shadow placeholder:text-ink-4 focus:bg-white focus:shadow-[0_0_0_3px_rgb(0_113_227/0.35)] focus:outline-none disabled:opacity-60"
            />
            {!detection && (
              <Button type="submit" disabled={!name || connecting} className="h-12 shrink-0 px-6 text-[15px]">{connecting ? "Connecting…" : "Connect"}</Button>
            )}
          </div>
        </form>
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <span className="px-1 text-[12px] text-ink-4">Try</span>
          {SOFTWARE_SUGGESTIONS.map((sw) => (
            <button
              key={sw}
              type="button"
              disabled={connecting}
              onClick={() => onPlatform(sw)}
              aria-pressed={sw === name}
              className={`rounded-full px-3.5 py-1.5 text-[12.5px] font-medium transition-colors disabled:opacity-50 ${sw === name ? "bg-accent/10 text-accent" : "bg-black/[0.04] text-ink-2 hover:bg-black/[0.07]"}`}
            >
              {sw}
            </button>
          ))}
        </div>
        {!detection && shown > 0 && <ProgressList lines={progress} shown={shown} className="mt-6 border-t border-hairline pt-5" />}
        {!detection && shown === 0 && (
          <p className="mt-6 border-t border-hairline pt-5 text-[12.5px] text-ink-4">You start in a test environment. No real money moves until the owner approves.</p>
        )}
      </Card>

      {!detection && (
        <div className="mt-8 grid grid-cols-3 gap-4">
          {WAYS.map((w) => (
            <Card key={w.title} className="p-5">
              <p className="text-[15px] font-semibold tracking-[-0.01em] text-ink">{w.title}</p>
              <p className="mt-1 text-[13px] leading-snug text-ink-3">{w.body}</p>
              <p className="mt-3 text-[12px] text-ink-4">{w.example}</p>
            </Card>
          ))}
        </div>
      )}

      {detection && (
        <div className="animate-fade-in mt-5">
          <Card className="overflow-hidden">
            <div className="flex items-start justify-between gap-4 p-7">
              <div>
                <p className="text-[22px] font-semibold tracking-[-0.02em] text-ink">{KIND[detection.kind].title}</p>
                <p className="mt-1 text-[13.5px] text-ink-3">{detection.account} · {detection.source}</p>
              </div>
              <span className="shrink-0 rounded-full bg-ok-fill/12 px-3 py-1 text-[12px] font-semibold text-ok">{KIND[detection.kind].label}</span>
            </div>
            <dl className="grid grid-cols-3 gap-px border-t border-hairline bg-hairline">
              <div className="bg-white px-7 py-4">
                <dt className="text-[12px] text-ink-4">What the Copilot found</dt>
                <dd className="mt-1 space-y-1 text-[14px] text-ink">{detection.found.map((f) => <p key={f}>{f}</p>)}</dd>
              </div>
              <div className="bg-white px-7 py-4">
                <dt className="text-[12px] text-ink-4">How it gets your bills</dt>
                <dd className="mt-1 text-[14px] text-ink">{detection.billsFrom}</dd>
              </div>
              <div className="bg-white px-7 py-4">
                <dt className="text-[12px] text-ink-4">What it's allowed to do</dt>
                <dd className="mt-1 space-y-1 text-[14px] text-ink">{detection.access.map((a) => <p key={a.label}>{a.label} {a.movesMoney && <MovesMoneyTag />}</p>)}</dd>
              </div>
            </dl>
            {detection.kind !== "connector" && (
              <p className="border-t border-hairline px-7 py-4 text-[13px] text-ink-3">The Copilot can't update {appName(detection.platform)} directly yet, so you'll see what's paid in the widget and can download it.</p>
            )}
          </Card>
          <div className="mt-7 flex justify-end"><Button onClick={onNext} className="px-5 py-2.5 text-[14px]">Continue</Button></div>
        </div>
      )}
    </div>
  );
}
