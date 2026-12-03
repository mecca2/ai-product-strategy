import { useEffect, useRef } from "react";
import type { CheckId, CodeLine, FixId } from "../types";
import { highlightLine } from "./highlight";

interface Props {
  lines: CodeLine[];
  lang: "js" | "py" | "sh";
  focus?: CheckId | null;
  focusTone?: "ok" | "missing";
  flashFixes?: ReadonlySet<FixId>;
}

export function CodeBlock({ lines, lang, focus, focusTone = "ok", flashFixes }: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!focus && !flashFixes?.size) return;
    const el = ref.current?.querySelector<HTMLElement>("[data-focus='true'], [data-new='true']");
    el?.scrollIntoView({ block: "center", behavior: "smooth" });
  }, [focus, flashFixes]);

  return (
    <div ref={ref} className="max-h-[560px] overflow-auto rounded-lg border border-slate-800 bg-slate-950 py-3 font-mono text-[12.5px] leading-[1.6]">
      <pre className="min-w-max">
        {lines.map((l, i) => {
          const focused = !!focus && l.tags.includes(focus);
          const isNew = !!l.fix && !!flashFixes?.has(l.fix);
          const bg = isNew
            ? "line-new border-emerald-400"
            : focused
              ? focusTone === "missing"
                ? "bg-amber-500/15 border-amber-400"
                : "bg-indigo-500/20 border-indigo-400"
              : "border-transparent";
          return (
            <div key={i} data-focus={focused} data-new={isNew} className={`flex border-l-2 pr-4 ${bg}`}>
              <span aria-hidden className="w-11 shrink-0 select-none pr-3 text-right text-slate-500">{i + 1}</span>
              <code className="whitespace-pre text-slate-200">{l.text ? highlightLine(l.text, lang) : " "}</code>
            </div>
          );
        })}
      </pre>
    </div>
  );
}
