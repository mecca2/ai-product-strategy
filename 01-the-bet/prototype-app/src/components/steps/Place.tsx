import { useState, type ReactNode } from "react";
import type { Detection, Place as PlaceMode } from "../../types";
import { SANDBOX_BILLS, WIDGET_SNIPPET, WIDGET_URL, appName, money } from "../../mock/data";
import { Button, Card, Check, StepHeader, sleep } from "../ui";

interface Props {
  detection: Detection;
  place: PlaceMode | null;
  /** The chosen place has been checked and works. */
  ready: boolean;
  /** Protections already on from the last setup. */
  preApplied: number;
  onPlace: (p: PlaceMode) => void;
  onReady: () => void;
  onNext: () => void;
}

type Way = "page" | "link" | "unsure";

/** Small picture of the result, so it's clear what "inside" and "hosted" mean. */
function Preview({ title, sidebar }: { title: string; sidebar: boolean }) {
  return (
    <div aria-hidden className="overflow-hidden rounded-[12px] bg-white text-left shadow-[0_0_0_1px_rgb(0_0_0/0.1)]">
      <div className="truncate bg-black/[0.05] px-3 py-1.5 text-[10.5px] text-ink-3">{title}</div>
      <div className="flex">
        {sidebar && (
          <div className="w-[72px] shrink-0 space-y-1.5 border-r border-hairline p-2.5 text-[10px] text-ink-4">
            <p>Home</p><p>Vendors</p><p className="font-semibold text-accent">Payments</p><p>Reports</p>
          </div>
        )}
        <div className="min-w-0 flex-1 p-3">
          <p className="text-[11px] font-semibold text-ink">Friday's payments</p>
          {SANDBOX_BILLS.slice(0, 3).map((b) => (
            <p key={b.id} className="mt-1.5 flex justify-between gap-2 text-[10.5px] text-ink-3"><span className="truncate">{b.vendor}</span><span className="tabular-nums">{money(b.amount)}</span></p>
          ))}
        </div>
      </div>
    </div>
  );
}

function CopyButton({ text, label }: { text: string; label: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <Button
      variant="secondary"
      onClick={async () => {
        try { await navigator.clipboard.writeText(text); } catch { return; }
        setCopied(true);
        setTimeout(() => setCopied(false), 1500);
      }}
    >
      {copied ? "Copied" : label}
    </Button>
  );
}

function Steps({ items }: { items: ReactNode[] }) {
  return (
    <ol className="space-y-3">
      {items.map((s, i) => (
        <li key={i} className="flex gap-3 text-[14px] leading-relaxed text-ink-2">
          <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-black/[0.06] text-[12px] font-semibold text-ink-3">{i + 1}</span>
          <div className="min-w-0 flex-1">{s}</div>
        </li>
      ))}
    </ol>
  );
}

export function Place({ detection: d, place, ready, preApplied, onPlace, onReady, onNext }: Props) {
  const [way, setWay] = useState<Way | null>(null);
  const [checking, setChecking] = useState(false);
  const app = appName(d.platform);
  const helper = d.kind === "own" ? "whoever looks after your app" : `your ${d.platform} admin`;

  async function check() {
    setChecking(true);
    await sleep(1400);
    setChecking(false);
    onReady();
  }

  const request = d.guide
    ? `Hi! Could you add payments to our ${d.platform}?\n\n${d.guide.steps.slice(0, -1).map((s, i) => `${i + 1}. ${s}`).join("\n")}\n\nIt starts in a test environment, so no real money will move. Let me know when it's done. Thanks!`
    : `Hi! Could you add our payment widget to ${app}?\n\n1. Add a new page or tab called Payments.\n2. Paste this into it: ${WIDGET_SNIPPET}\n3. Only let people who pay bills see the page.\n\nIf pages can't be added, a menu link to ${WIDGET_URL} works too.\n\nThe snippet has no passwords or bank details in it, and people still sign in to use it. Thanks!`;

  const checkButton = ready ? (
    <p role="status" className="flex items-center gap-2 text-[14px] font-medium text-ok"><Check /> It works. Payments now show up in {app}.</p>
  ) : (
    <Button onClick={check} disabled={checking}>{checking ? "Checking…" : "Check that it works"}</Button>
  );

  return (
    <div className="animate-fade-in">
      <StepHeader eyebrow="Step 4 · Add it" title="Where should payments live?">
        Everything is ready-made. You choose where it goes, and the Copilot sets it up.
        {preApplied > 0 && ` ${preApplied} protections from your last setup are already on.`}
      </StepHeader>

      <div role="radiogroup" aria-label="Where payments live" className="grid grid-cols-2 gap-4">
        {([
          ["inside", `Inside ${app}`, "Pay bills without leaving the software you use.", <Preview key="i" title={d.platform} sidebar />],
          ["hosted", "On its own page", "A secure web page you can bookmark. Nothing to install.", <Preview key="h" title={WIDGET_URL.replace("https://", "")} sidebar={false} />],
        ] as const).map(([mode, title, body, preview]) => (
          <button
            key={mode}
            type="button"
            role="radio"
            aria-checked={place === mode}
            onClick={() => place !== mode && onPlace(mode)}
            className={`rounded-[20px] bg-white p-5 text-left transition-shadow ${place === mode ? "shadow-[0_0_0_2.5px_rgb(0_113_227)]" : "card-shadow hover:shadow-[0_0_0_1.5px_rgb(0_113_227/0.4)]"}`}
          >
            {preview}
            <span className="mt-4 flex items-center gap-2 text-[16px] font-semibold tracking-[-0.01em] text-ink">
              {title}
              {mode === "inside" && <span className="rounded-full bg-accent/10 px-2 py-0.5 text-[11px] font-semibold text-accent">Recommended</span>}
            </span>
            <span className="mt-1 block text-[13px] text-ink-3">{body}</span>
          </button>
        ))}
      </div>

      {place === "hosted" && (
        <Card className="animate-fade-in mt-5 p-7">
          <p className="text-[17px] font-semibold tracking-[-0.015em] text-ink">Your page is ready</p>
          <p className="mt-1 text-[14px] text-ink-2">Sign in with your work email. Bookmark it, or share it with anyone who pays bills.</p>
          <div className="mt-4 flex items-center gap-3">
            <code className="min-w-0 flex-1 truncate rounded-[12px] bg-black/[0.04] px-4 py-2.5 font-mono text-[13px] text-ink">{WIDGET_URL}</code>
            <CopyButton text={WIDGET_URL} label="Copy link" />
          </div>
          <p className="mt-3 text-[12px] text-ink-4">Sample address for this demo. You can move payments inside {app} later.</p>
        </Card>
      )}

      {place === "inside" && d.guide && (
        <Card className="animate-fade-in mt-5 p-7">
          <p className="text-[17px] font-semibold tracking-[-0.015em] text-ink">How to add it to {d.platform}</p>
          <p className="mb-4 mt-1 text-[13.5px] text-ink-3">Who can do this: {d.guide.who.charAt(0).toLowerCase() + d.guide.who.slice(1)}.</p>
          <Steps items={d.guide.steps} />
          <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-hairline pt-5">
            {checkButton}
            {!ready && <CopyButton text={request} label="Not an admin? Copy a message to send" />}
          </div>
          <p className="mt-3 text-[12px] text-ink-4">Sample steps. Menu names may differ in your version.</p>
        </Card>
      )}

      {place === "inside" && !d.guide && (
        <Card className="animate-fade-in mt-5 p-7">
          <fieldset>
            <legend className="text-[17px] font-semibold tracking-[-0.015em] text-ink">Can you add a page, tab or link to {app}?</legend>
            <div className="mt-3 flex flex-wrap gap-2">
              {([["page", "Yes, a page or tab"], ["link", "Only a link"], ["unsure", "I'm not sure"]] as [Way, string][]).map(([w, label]) => (
                <label key={w} className={`flex cursor-pointer items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-[13px] font-medium ${way === w ? "text-accent shadow-[0_0_0_2px_rgb(0_113_227/0.6)]" : "text-ink-2 shadow-[0_0_0_1px_rgb(0_0_0/0.12)]"}`}>
                  <input type="radio" name="way" checked={way === w} onChange={() => setWay(w)} className="accent-[#0071e3]" />{label}
                </label>
              ))}
            </div>
          </fieldset>

          {way && (
            <div key={way} className="animate-fade-in mt-5 border-t border-hairline pt-5">
              {way === "page" && (
                <Steps items={[
                  <>In {app}, open the settings where you add pages or tabs. Look for <strong>Customize</strong>, <strong>Pages</strong> or <strong>Dashboard</strong>.</>,
                  <>Add a new page called <strong>Payments</strong>. Choose <strong>Embed</strong>, <strong>HTML</strong> or <strong>Web page</strong> if you're asked for a type.</>,
                  <>
                    Paste this in, then save:
                    <div className="mt-2 flex items-center gap-3">
                      <code className="min-w-0 flex-1 truncate rounded-[12px] bg-black/[0.04] px-4 py-2.5 font-mono text-[12.5px] text-ink">{WIDGET_SNIPPET}</code>
                      <CopyButton text={WIDGET_SNIPPET} label="Copy" />
                    </div>
                  </>,
                  "Only let people who pay bills see the page. They'll still sign in to use it.",
                  "Open the page. If you see your bills, choose Check that it works. If it's blank, the app may block embedded pages, so use a link instead.",
                ]} />
              )}
              {way === "link" && (
                <Steps items={[
                  <>In {app}, open the settings for your menu, shortcuts or favorites.</>,
                  <>Add a link called <strong>Payments</strong> that goes to:
                    <div className="mt-2 flex items-center gap-3">
                      <code className="min-w-0 flex-1 truncate rounded-[12px] bg-black/[0.04] px-4 py-2.5 font-mono text-[12.5px] text-ink">{WIDGET_URL}</code>
                      <CopyButton text={WIDGET_URL} label="Copy" />
                    </div>
                  </>,
                  "Click it. Your payment page should open in a new tab.",
                ]} />
              )}
              {way === "unsure" && (
                <>
                  <Steps items={[
                    <>Open the settings in {app}. Do you see <strong>Customize</strong>, <strong>Pages</strong>, <strong>Integrations</strong> or <strong>Embed</strong>? If so, choose “Yes, a page or tab” above.</>,
                    <>If not, ask {helper}. We've written the message for you.</>,
                    "In the meantime, use your own payment page. It works right away, and you can move it later.",
                  ]} />
                </>
              )}
              <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-hairline pt-5">
                {way !== "unsure" && checkButton}
                {(way === "unsure" || !ready) && <CopyButton text={request} label={`Copy a message for ${helper}`} />}
                {way === "unsure" && <Button onClick={() => onPlace("hosted")}>Use my own page for now</Button>}
              </div>
              {way !== "unsure" && <p className="mt-3 text-[12px] text-ink-4">The snippet and link contain no passwords or bank details. Sample address for this demo.</p>}
            </div>
          )}
        </Card>
      )}

      <div className="mt-7 flex items-center justify-between">
        <p className="text-[12.5px] text-ink-4">Still in the test environment. No real money moves.</p>
        <Button onClick={onNext} disabled={!ready} className="px-5 py-2.5 text-[14px]">Test it</Button>
      </div>
    </div>
  );
}
