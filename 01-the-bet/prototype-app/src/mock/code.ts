import type { CheckId, CodeLine, CodeTab, DiffLine, FixId, Setup } from "../types";
import { erpIdent } from "./data";
import nodeSrc from "./code/node.txt?raw";
import pythonSrc from "./code/python.txt?raw";
import curlSrc from "./code/curl.txt?raw";

const SOURCES: Record<CodeTab, string> = { "Node.js": nodeSrc, Python: pythonSrc, cURL: curlSrc };

interface Frame { fix?: FixId; tags: CheckId[] }

/**
 * Templates use `@@begin fix=<id> tags=<a,b>` / `@@end` markers (nestable).
 * Lines inside a fix block only appear once that fix has been applied.
 */
export function assemble(tab: CodeTab, setup: Setup, fixes: ReadonlySet<FixId>): CodeLine[] {
  const out: CodeLine[] = [];
  const stack: Frame[] = [];
  const erp = erpIdent(setup.system);
  for (const raw of SOURCES[tab].split("\n")) {
    const begin = raw.match(/^@@begin(.*)$/);
    if (begin) {
      const fix = begin[1].match(/fix=(\w+)/)?.[1] as FixId | undefined;
      const tags = (begin[1].match(/tags=([\w,]+)/)?.[1].split(",") ?? []) as CheckId[];
      stack.push({ fix, tags });
      continue;
    }
    if (raw.startsWith("@@end")) { stack.pop(); continue; }
    if (stack.some((f) => f.fix && !fixes.has(f.fix))) continue;
    const fix = [...stack].reverse().find((f) => f.fix)?.fix;
    out.push({
      text: raw.replaceAll("{{SYSTEM}}", setup.system).replaceAll("{{erp}}", erp),
      tags: stack.flatMap((f) => f.tags),
      fix,
    });
  }
  while (out.length && out[out.length - 1].text === "") out.pop();
  return out;
}

/** Lines added by one fix, shown with one line of context per hunk. */
export function diffFor(tab: CodeTab, setup: Setup, fixes: ReadonlySet<FixId>, fix: FixId): DiffLine[] {
  const lines = assemble(tab, setup, new Set([...fixes, fix]));
  const show = new Set<number>();
  lines.forEach((l, i) => {
    if (l.fix === fix) [i - 1, i, i + 1].forEach((j) => j >= 0 && j < lines.length && show.add(j));
  });
  const out: DiffLine[] = [];
  let prev = -2;
  [...show].sort((a, b) => a - b).forEach((i) => {
    if (prev >= 0 && i > prev + 1) out.push({ kind: "gap", text: "…" });
    out.push({ kind: lines[i].fix === fix ? "add" : "context", text: lines[i].text, lineNo: i + 1 });
    prev = i;
  });
  return out;
}
