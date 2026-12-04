import { useEffect, useRef, useState } from "react";
import type { ChatMessage } from "../types";
import { SUGGESTED_QUESTIONS, type AnswerContext, mockCopilot } from "../mock/copilot";
import { Sparkle } from "./ui";

interface Props {
  open: boolean;
  onToggle: () => void;
  context: AnswerContext;
}

export function ChatPanel({ open, onToggle, context }: Props) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: "copilot", text: "Hi Maya. I'll connect to your system, build the payment automation in its own language, test it and install it. No coding needed. Ask me anything about a step, or try a question below." },
  ]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const listRef = useRef<HTMLDivElement>(null);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearInterval(timer.current), []);
  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" });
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
      <aside className="glass flex w-14 shrink-0 flex-col items-center border-l border-hairline pt-4">
        <button
          type="button"
          onClick={onToggle}
          aria-label="Open Copilot chat"
          className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-[#0071e3] via-[#8e44ec] to-[#e0457b] text-white shadow-md transition-transform hover:scale-105"
        >
          <Sparkle className="h-4 w-4" />
        </button>
        <span className="mt-3 text-[11px] font-medium text-ink-3 [writing-mode:vertical-rl]">Copilot</span>
      </aside>
    );
  }

  return (
    <aside aria-label="Copilot chat" className="glass flex w-[360px] shrink-0 flex-col border-l border-hairline">
      <div className="flex h-14 items-center justify-between px-4">
        <div className="flex items-center gap-2.5">
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-[#0071e3] via-[#8e44ec] to-[#e0457b] text-white">
            <Sparkle className="h-3.5 w-3.5" />
          </span>
          <div>
            <p className="text-[14px] font-semibold leading-tight tracking-[-0.01em] text-ink">Copilot</p>
            <p className="text-[11px] leading-tight text-ink-4">{busy ? "Thinking…" : "Ready"}</p>
          </div>
        </div>
        <button type="button" onClick={onToggle} aria-label="Collapse Copilot chat" className="rounded-full px-2.5 py-1 text-[12px] font-medium text-accent hover:bg-accent/[0.08]">
          Hide
        </button>
      </div>
      <div ref={listRef} className="flex-1 space-y-2.5 overflow-y-auto px-4 pb-4" aria-live="polite">
        {messages.map((m, i) => (
          <div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
            <div
              className={
                m.role === "user"
                  ? "animate-fade-in max-w-[85%] rounded-[20px] rounded-br-[6px] bg-accent px-3.5 py-2 text-[14px] leading-snug text-white"
                  : "animate-fade-in max-w-[92%] whitespace-pre-line rounded-[20px] rounded-bl-[6px] bg-black/[0.055] px-3.5 py-2 text-[14px] leading-[1.45] text-ink"
              }
            >
              {m.text}
              {m.streaming && <span className="ml-0.5 inline-block h-3.5 w-[3px] animate-pulse rounded-full bg-accent align-middle" />}
            </div>
          </div>
        ))}
      </div>
      <div className="space-y-2.5 border-t border-hairline p-3">
        <div className="flex flex-col gap-1.5">
          {SUGGESTED_QUESTIONS.map((q) => (
            <button
              key={q}
              type="button"
              disabled={busy}
              onClick={() => ask(q)}
              className="rounded-[12px] bg-white/70 px-3 py-2 text-left text-[12.5px] leading-snug text-ink-2 shadow-[0_0_0_1px_rgb(0_0_0/0.06)] transition-colors hover:bg-white hover:text-accent disabled:opacity-50"
            >
              {q}
            </button>
          ))}
        </div>
        <form onSubmit={(e) => { e.preventDefault(); ask(input); }} className="relative flex items-center">
          <label htmlFor="chat-input" className="sr-only">Ask the Copilot</label>
          <input
            id="chat-input"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about this integration"
            className="h-10 min-w-0 flex-1 rounded-full bg-white pl-4 pr-11 text-[14px] text-ink shadow-[0_0_0_1px_rgb(0_0_0/0.1)] placeholder:text-ink-4 focus:shadow-[0_0_0_3px_rgb(0_113_227/0.35)] focus:outline-none"
          />
          <button
            type="submit"
            aria-label="Ask"
            disabled={busy || !input.trim()}
            className="absolute right-1.5 flex h-7 w-7 items-center justify-center rounded-full bg-accent text-white transition-opacity disabled:opacity-30"
          >
            <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="h-3.5 w-3.5" aria-hidden><path d="M10 15.5v-11M5.5 9 10 4.5 14.5 9" /></svg>
          </button>
        </form>
      </div>
    </aside>
  );
}
