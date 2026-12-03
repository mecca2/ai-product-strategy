import { useEffect, useRef, useState } from "react";
import type { ChatMessage } from "../types";
import { SUGGESTED_QUESTIONS, type AnswerContext, mockCopilot } from "../mock/copilot";

interface Props {
  open: boolean;
  onToggle: () => void;
  context: AnswerContext;
}

export function ChatPanel({ open, onToggle, context }: Props) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: "copilot", text: "Hi Maya. I'll plan, write and stress-test this integration with you. Ask me anything about a step, or try a question below." },
  ]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const listRef = useRef<HTMLDivElement>(null);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearInterval(timer.current), []);
  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight });
  }, [messages]);

  async function ask(question: string) {
    if (busy || !question.trim()) return;
    setBusy(true);
    setInput("");
    setMessages((m) => [...m, { role: "user", text: question }, { role: "copilot", text: "", streaming: true }]);
    const full = await mockCopilot.answer(question, context);
    let shown = 0;
    timer.current = window.setInterval(() => {
      shown = Math.min(full.length, shown + 4);
      setMessages((m) => {
        const copy = m.slice();
        copy[copy.length - 1] = { role: "copilot", text: full.slice(0, shown), streaming: shown < full.length };
        return copy;
      });
      if (shown >= full.length) {
        window.clearInterval(timer.current);
        setBusy(false);
      }
    }, 16);
  }

  if (!open) {
    return (
      <aside className="flex w-12 shrink-0 flex-col items-center border-l border-slate-800 bg-slate-950 pt-3">
        <button type="button" onClick={onToggle} aria-label="Open Copilot chat" className="rounded-md p-2 text-slate-300 hover:bg-slate-800">
          <svg viewBox="0 0 20 20" fill="currentColor" className="h-5 w-5" aria-hidden><path d="M3 4.5A2.5 2.5 0 0 1 5.5 2h9A2.5 2.5 0 0 1 17 4.5v7a2.5 2.5 0 0 1-2.5 2.5H9l-4 3.5V14h0A2.5 2.5 0 0 1 3 11.5v-7Z" /></svg>
        </button>
        <span className="mt-2 text-[11px] text-slate-400 [writing-mode:vertical-rl]">Copilot</span>
      </aside>
    );
  }

  return (
    <aside aria-label="Copilot chat" className="flex w-[340px] shrink-0 flex-col border-l border-slate-800 bg-slate-950">
      <div className="flex h-12 items-center justify-between border-b border-slate-800 px-4">
        <p className="text-sm font-semibold text-slate-100">Copilot</p>
        <button type="button" onClick={onToggle} aria-label="Collapse Copilot chat" className="rounded-md px-2 py-1 text-xs text-slate-300 hover:bg-slate-800">
          Collapse →
        </button>
      </div>
      <div ref={listRef} className="flex-1 space-y-3 overflow-y-auto p-4" aria-live="polite">
        {messages.map((m, i) => (
          <div key={i} className={m.role === "user" ? "ml-8 rounded-lg bg-indigo-600 px-3 py-2 text-sm text-white" : "mr-2 whitespace-pre-line rounded-lg bg-slate-900 px-3 py-2 text-sm leading-relaxed text-slate-200 ring-1 ring-slate-800"}>
            {m.text}
            {m.streaming && <span className="ml-0.5 inline-block h-3.5 w-1.5 animate-pulse bg-indigo-300 align-middle" />}
          </div>
        ))}
      </div>
      <div className="space-y-2 border-t border-slate-800 p-3">
        <div className="flex flex-col gap-1.5">
          {SUGGESTED_QUESTIONS.map((q) => (
            <button key={q} type="button" disabled={busy} onClick={() => ask(q)} className="rounded-md border border-slate-700 px-2.5 py-1.5 text-left text-xs text-slate-200 hover:border-indigo-400 hover:text-white disabled:opacity-50">
              {q}
            </button>
          ))}
        </div>
        <form onSubmit={(e) => { e.preventDefault(); ask(input); }} className="flex gap-2">
          <label htmlFor="chat-input" className="sr-only">Ask the Copilot</label>
          <input
            id="chat-input"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about this integration…"
            className="min-w-0 flex-1 rounded-md border border-slate-700 bg-slate-900 px-2.5 py-1.5 text-sm text-slate-100 placeholder:text-slate-500 focus:border-indigo-400 focus:outline-none"
          />
          <button type="submit" disabled={busy || !input.trim()} className="rounded-md bg-indigo-600 px-3 text-sm font-medium text-white hover:bg-indigo-500 disabled:bg-slate-800 disabled:text-slate-400">
            Ask
          </button>
        </form>
      </div>
    </aside>
  );
}
