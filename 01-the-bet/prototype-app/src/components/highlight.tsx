import type { ReactNode } from "react";

type Lang = "js" | "py" | "sh";

const PATTERNS: Record<Lang, RegExp> = {
  js: /(\/\/.*$)|("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|`(?:\\.|[^`\\])*`)|\b(\d[\d_]*(?:\.\d+)?)\b|\b(async|await|const|let|function|return|if|for|of|import|from|export|new|throw|continue|null|true|false|default)\b|\b([A-Za-z_$][\w$]*)(?=\()/g,
  py: /(#.*$)|([fbr]?"(?:\\.|[^"\\])*"|[fbr]?'(?:\\.|[^'\\])*')|\b(\d+(?:\.\d+)?)\b|\b(def|return|if|elif|else|for|in|import|from|not|and|or|raise|continue|None|True|False)\b|\b([A-Za-z_]\w*)(?=\()/g,
  sh: /((?:^|\s)#.*$)|("(?:\\.|[^"\\])*"|'[^']*')|\b(\d+(?:\.\d+)?)\b|\b(curl|export)\b|(\$\w+)/g,
};

const CLASSES = [
  "text-[#7f8c98] italic",  // comment
  "text-[#fc6a5d]",         // string
  "text-[#d0bf69]",         // number
  "text-[#fc5fa3] font-medium", // keyword
  "text-[#67b7a4]",         // call / variable
];

export function highlightLine(text: string, lang: Lang): ReactNode[] {
  const re = new RegExp(PATTERNS[lang].source, "g");
  const out: ReactNode[] = [];
  let last = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(text))) {
    if (m[0] === "") { re.lastIndex++; continue; }
    if (m.index > last) out.push(text.slice(last, m.index));
    const group = m.slice(1).findIndex((g) => g !== undefined);
    out.push(<span key={m.index} className={CLASSES[group]}>{m[0]}</span>);
    last = m.index + m[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

export function langFor(tab: string): Lang {
  return tab === "Python" ? "py" : tab === "cURL" ? "sh" : "js";
}
