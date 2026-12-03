import { useEffect, useRef, useState } from "react";
import type { CheckId, CodeLine, CodeTab, FixId } from "../../types";
import { CHECKS, MCP_SNIPPET } from "../../mock/data";
import { CodeBlock } from "../CodeBlock";
import { langFor } from "../highlight";
import { Button, StepHeader } from "../ui";

interface Props {
  code: Record<CodeTab, CodeLine[]> | null;
  tab: CodeTab;
  onTab: (t: CodeTab) => void;
  focus: CheckId | null;
  focusMissing: boolean;
  onClearFocus: () => void;
  flashFixes: ReadonlySet<FixId>;
  fixCount: number;
  onRun: () => void;
}

const TABS: CodeTab[] = ["Node.js", "Python", "cURL"];

export function Code({ code, tab, onTab, focus, focusMissing, onClearFocus, flashFixes, fixCount, onRun }: Props) {
  const [copied, setCopied] = useState(false);
  const [modal, setModal] = useState(false);
  const lines = code?.[tab] ?? [];
  const check = CHECKS.find((c) => c.id === focus);

  async function copy() {
    try {
      await navigator.clipboard.writeText(lines.map((l) => l.text).join("\n"));
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      /* clipboard unavailable; ignore in demo */
    }
  }

  return (
    <div className="animate-fade-in">
      <StepHeader eyebrow="Step 3 · Code" title="Your integration code">
        {fixCount === 0
          ? "A working first draft that follows the plan. Before you ship it, the Copilot will run it through payment failures you might not think to test."
          : `Includes ${fixCount} fix${fixCount > 1 ? "es" : ""} applied from the payment simulation, highlighted in green.`}
      </StepHeader>

      {check && (
        <div className={`mb-3 flex items-center justify-between rounded-lg px-4 py-2.5 text-sm ring-1 ${focusMissing ? "bg-amber-500/10 text-amber-100 ring-amber-500/30" : "bg-indigo-500/10 text-indigo-100 ring-indigo-500/30"}`}>
          <span>
            <strong className="font-semibold">{check.label}:</strong>{" "}
            {focusMissing ? "the safety behavior is missing around the highlighted lines." : "highlighted lines implement this check."}
          </span>
          <button type="button" onClick={onClearFocus} className="text-xs underline">Clear</button>
        </div>
      )}

      <div className="mb-2 flex items-center justify-between">
        <div role="tablist" aria-label="Code language" className="flex gap-1 rounded-lg bg-slate-900 p-1 ring-1 ring-slate-800">
          {TABS.map((t) => (
            <button
              key={t}
              role="tab"
              type="button"
              aria-selected={tab === t}
              onClick={() => onTab(t)}
              className={`rounded-md px-3 py-1 text-sm ${tab === t ? "bg-slate-700 text-white" : "text-slate-300 hover:text-white"}`}
            >
              {t}
            </button>
          ))}
        </div>
        <div className="flex gap-2">
          <Button variant="secondary" onClick={copy}>{copied ? "Copied" : "Copy"}</Button>
          <Button variant="secondary" onClick={() => setModal(true)}>Use in your editor</Button>
        </div>
      </div>

      <CodeBlock lines={lines} lang={langFor(tab)} focus={focus} focusTone={focusMissing ? "missing" : "ok"} flashFixes={flashFixes} />

      <div className="mt-5 flex items-center justify-between">
        <p className="text-xs text-slate-400">{lines.length} lines · secrets read from environment variables</p>
        <Button onClick={onRun}>Run payment simulation →</Button>
      </div>

      {modal && <EditorModal onClose={() => setModal(false)} />}
    </div>
  );
}

function EditorModal({ onClose }: { onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-6" onClick={onClose}>
      <div role="dialog" aria-modal="true" aria-labelledby="editor-title" onClick={(e) => e.stopPropagation()} className="animate-pop w-full max-w-lg rounded-xl border border-slate-700 bg-slate-900 p-6 shadow-2xl">
        <h3 id="editor-title" className="text-lg font-semibold text-slate-50">Use the Copilot in your editor</h3>
        <p className="mt-2 text-sm leading-relaxed text-slate-300">
          The Copilot also runs inside Claude Code and Cursor as MCP tools. Plan, generate, simulate and review the same way, without leaving your editor. Add it to your MCP config:
        </p>
        <pre className="mt-4 overflow-x-auto rounded-lg border border-slate-800 bg-slate-950 p-3 font-mono text-xs text-slate-200">{MCP_SNIPPET}</pre>
        <p className="mt-2 text-xs font-medium text-amber-300">Illustrative, not a real endpoint.</p>
        <div className="mt-5 flex justify-end">
          <Button ref={closeRef} onClick={onClose}>Got it</Button>
        </div>
      </div>
    </div>
  );
}
