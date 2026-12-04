import { useEffect, useRef } from "react";
import type { CheckId, CodeLine, FixId } from "../types";
import { highlightLine } from "./highlight";
import { CodeWindow } from "./ui";

interface Props {
  lines: CodeLine[];
  lang: "js" | "py" | "sh";
  focus?: CheckId | null;
  focusTone?: "ok" | "missing";
  flashFixes?: ReadonlySet<FixId>;
  title?: string;
}

const FILE = { js: "pay-bills.js", py: "pay_bills.py", sh: "pay-bills.sh" } as const;

export function CodeBlock({ lines, lang, focus, focusTone = "ok", flashFixes, title }: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!focus && !flashFixes?.size) return;
    const el = ref.current?.querySelector<HTMLElement>("[data-focus='true'], [data-new='true']");
    el?.scrollIntoView({ block: "center", behavior: "smooth" });
  }, [focus, flashFixes]);

  return (
    <CodeWindow title={title ?? FILE[lang]}>
    <div ref={ref} className="scroll-dark max-h-[560px] overflow-auto py-3 font-mono text-[12.5px] leading-[1.65]">
      <pre className="min-w-max">
        {lines.map((l, i) => {
          const focused = !!focus && l.tags.includes(focus);
          const isNew = !!l.fix && !!flashFixes?.has(l.fix);
          const bg = isNew
            ? "line-new border-[#30d158]"
            : focused
              ? focusTone === "missing"
                ? "bg-[#ff9f0a]/15 border-[#ff9f0a]"
                : "bg-[#0a84ff]/20 border-[#0a84ff]"
              : "border-transparent";
          return (
            <div key={i} data-focus={focused} data-new={isNew} className={`flex border-l-2 pr-4 ${bg}`}>
              <span aria-hidden className="w-11 shrink-0 select-none pr-3 text-right text-white/25">{i + 1}</span>
              <code className="whitespace-pre text-[#e5e5ea]">{l.text ? highlightLine(l.text, lang) : " "}</code>
            </div>
          );
        })}
      </pre>
    </div>
    </CodeWindow>
  );
}
