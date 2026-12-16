import { useState } from "react";
import type { CheckId, CodeFiles, Detection, FixId } from "../../types";
import { CHECKS } from "../../mock/data";
import { CodeBlock } from "../CodeBlock";
import { Button, Card, Chevron, MovesMoneyTag, StepHeader } from "../ui";

interface Props {
  detection: Detection;
  code: CodeFiles | null;
  file: number;
  onFile: (i: number) => void;
  codeOpen: boolean;
  onCodeOpen: (open: boolean) => void;
  focus: CheckId | null;
  focusMissing: boolean;
  onClearFocus: () => void;
  flashFixes: ReadonlySet<FixId>;
  fixCount: number;
  /** Fixes built in from memory before any testing. */
  preApplied: number;
  onInstall: () => void;
}

export function Build(p: Props) {
  const [copied, setCopied] = useState(false);
  const { detection: d } = p;
  const files = p.code ?? [];
  const current = files[p.file];
  const check = CHECKS.find((c) => c.id === p.focus);

  function viewFile(name?: string) {
    const i = files.findIndex((f) => f.name === name);
    if (i >= 0) p.onFile(i);
    p.onCodeOpen(true);
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(current.lines.map((l) => l.text).join("\n"));
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      /* clipboard unavailable; ignore in demo */
    }
  }

  return (
    <div className="animate-fade-in">
      <StepHeader eyebrow="Step 4 · Build" title={d.route === "repo" ? "What the Copilot will add to your app" : d.route === "api" ? `What the Copilot will set up for ${d.platform}` : `What the Copilot will install in ${d.platform}`}>
        {p.preApplied > 0 && p.fixCount === p.preApplied
          ? `${d.components.length} pieces, built in ${d.builtIn}. ${p.preApplied} fixes from your last integration are already in, so testing starts ahead.`
          : p.fixCount === 0
          ? `${d.components.length} pieces, built in ${d.builtIn}. Next, the Copilot installs them in your sandbox and runs them through payment problems you might not think to test.`
          : `Includes ${p.fixCount} fix${p.fixCount > 1 ? "es" : ""} from testing. Changed code is highlighted in green.`}
      </StepHeader>

      {p.preApplied > 0 && (
        <div className="animate-fade-in mb-4 flex items-center gap-4 rounded-[18px] bg-gradient-to-r from-indigo-apple/[0.12] to-[#af52de]/[0.06] px-5 py-4">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#5e5ce6] to-[#af52de] text-[13px] font-semibold text-white">{p.preApplied}</span>
          <div>
            <p className="text-[15px] font-semibold tracking-[-0.01em] text-ink">Fixes from memory are already built in</p>
            <p className="text-[13px] text-ink-3">You approved {p.preApplied === 1 ? "this fix" : "these fixes"} on your last integration, so the Copilot wrote {p.preApplied === 1 ? "it" : "them"} in from the start. Open the code to see them highlighted.</p>
          </div>
        </div>
      )}

      <Card className="overflow-hidden">
        {d.components.map((c, i) => (
          <div key={c.name} className={`flex items-center gap-4 px-6 py-4 ${i ? "border-t border-hairline" : ""} ${c.movesMoney ? "bg-caution-fill/[0.05]" : ""}`}>
            <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[12px] font-semibold tabular-nums ${c.movesMoney ? "bg-caution-fill text-white" : "bg-black/[0.05] text-ink-3"}`}>{i + 1}</span>
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <p className="text-[15px] font-semibold tracking-[-0.01em] text-ink">{c.name}</p>
                <span className="rounded-full bg-black/[0.05] px-2 py-0.5 text-[11px] font-medium text-ink-3">{c.kind}</span>
                {c.movesMoney && <MovesMoneyTag />}
              </div>
              <p className="mt-0.5 text-[13.5px] leading-snug text-ink-3">{c.description}</p>
            </div>
            {c.file && (
              <Button variant="ghost" className="shrink-0 px-3 py-1 text-[12.5px]" onClick={() => viewFile(c.file)}>View code</Button>
            )}
          </div>
        ))}
      </Card>
      <p className="mt-2 px-1 text-[12px] text-ink-4">
        {d.route === "native" ? `Installed with: ${d.installMethod}.` : d.route === "repo" ? "Delivered as a pull request to your repository." : `Hosted by Payment Automation Copilot and connected to ${d.platform}.`} You can remove everything in one click. Payment Automation Copilot endpoint names in the code are illustrative.
      </p>

      <div className="mt-6">
        <button
          type="button"
          aria-expanded={p.codeOpen}
          onClick={() => p.onCodeOpen(!p.codeOpen)}
          className="lift card-shadow flex w-full items-center justify-between rounded-[20px] bg-white px-6 py-4 text-left"
        >
          <span>
            <span className="text-[15px] font-semibold tracking-[-0.01em] text-ink">For your IT team: view the code</span>
            <span className="ml-2 text-[12px] text-ink-4">{files.length} file{files.length === 1 ? "" : "s"} · {d.builtIn}</span>
          </span>
          <Chevron className={`h-4 w-4 text-ink-4 transition-transform duration-200 ${p.codeOpen ? "rotate-90" : ""}`} />
        </button>

        {p.codeOpen && current && (
          <div className="animate-fade-in mt-4">
            {d.previewNote && (
              <p className="mb-3 rounded-[14px] bg-black/[0.04] px-4 py-3 text-[13.5px] text-ink-2">{d.previewNote}</p>
            )}
            {check && (
              <div className={`animate-fade-in mb-3 flex items-center justify-between rounded-[14px] px-4 py-3 text-[13.5px] text-ink-2 ${p.focusMissing ? "bg-caution-fill/12" : "bg-accent/10"}`}>
                <span>
                  <strong className={`font-semibold ${p.focusMissing ? "text-caution" : "text-accent"}`}>{check.label}:</strong>{" "}
                  {p.focusMissing ? "this safety step is missing around the highlighted lines." : "the highlighted lines handle this."}
                </span>
                <button type="button" onClick={p.onClearFocus} className="rounded-full px-2.5 py-0.5 text-[12px] font-medium text-ink-3 hover:bg-black/5">Clear</button>
              </div>
            )}
            <div className="mb-3 flex items-center justify-between gap-3">
              <div role="tablist" aria-label="Files" className="flex min-w-0 overflow-x-auto rounded-[10px] bg-black/[0.06] p-[3px]">
                {files.map((f, i) => (
                  <button
                    key={f.name}
                    role="tab"
                    type="button"
                    aria-selected={p.file === i}
                    onClick={() => p.onFile(i)}
                    className={`whitespace-nowrap rounded-[8px] px-3 py-1 font-mono text-[12px] transition-all duration-200 ${p.file === i ? "bg-white text-ink shadow-[0_1px_3px_rgb(0_0_0/0.12),0_0_0_0.5px_rgb(0_0_0/0.04)]" : "text-ink-3 hover:text-ink"}`}
                  >
                    {f.name}
                  </button>
                ))}
              </div>
              <Button variant="secondary" onClick={copy}>{copied ? "Copied" : "Copy"}</Button>
            </div>
            <CodeBlock title={current.name} lines={current.lines} lang="js" focus={p.focus} focusTone={p.focusMissing ? "missing" : "ok"} flashFixes={p.flashFixes} />
          </div>
        )}
      </div>

      <div className="mt-7 flex items-center justify-between">
        <p className="text-[12.5px] text-ink-4">Nothing is installed in production until every test passes.</p>
        <Button onClick={p.onInstall} className="px-5 py-2.5 text-[14px]">Install in sandbox and test</Button>
      </div>
    </div>
  );
}
