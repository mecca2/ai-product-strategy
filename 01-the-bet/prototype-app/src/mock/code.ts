import type { CheckId, CodeFiles, CodeKind, CodeLine, Detection, DiffLine, FixId } from "../types";
import { erpIdent } from "./data";
import hosted from "./code/hosted_automation.txt?raw";
import ssRun from "./code/ss_payment_run.txt?raw";
import ssListener from "./code/ss_listener.txt?raw";
import ssClient from "./code/ss_client.txt?raw";

const FILES: Record<CodeKind, { name: string; src: string }[]> = {
  suitescript: [
    { name: "bill_friday_payment_run.js", src: ssRun },
    { name: "bill_status_listener.js", src: ssListener },
    { name: "bill_client.js", src: ssClient },
  ],
  hosted: [{ name: "bill_hosted_automation.js", src: hosted }],
};

interface Frame { fix?: FixId; tags: CheckId[] }

/**
 * Templates use `@@begin fix=<id> tags=<a,b>` / `@@end` markers (nestable).
 * Lines inside a fix block only appear once that fix has been applied.
 */
function assembleOne(src: string, d: Detection, fixes: ReadonlySet<FixId>): CodeLine[] {
  const out: CodeLine[] = [];
  const stack: Frame[] = [];
  const erp = erpIdent(d.platform);
  for (const raw of src.split("\n")) {
    const begin = raw.match(/^@@begin(.*)$/);
    if (begin) {
      const fix = begin[1].match(/fix=(\w+)/)?.[1] as FixId | undefined;
      const tags = (begin[1].match(/tags=([\w,]+)/)?.[1].split(",") ?? []) as CheckId[];
      stack.push({ fix, tags });
      continue;
    }
    if (raw.startsWith("@@end")) { stack.pop(); continue; }
    if (stack.some((f) => f.fix && !fixes.has(f.fix))) continue;
    out.push({
      text: raw.replaceAll("{{NOTE}}", d.codeNote ?? "").replaceAll("{{SYSTEM}}", d.route === "repo" ? "your app" : d.platform).replaceAll("{{erp}}", erp),
      tags: stack.flatMap((f) => f.tags),
      fix: [...stack].reverse().find((f) => f.fix)?.fix,
    });
  }
  while (out.length && out[out.length - 1].text === "") out.pop();
  return out;
}

export function assemble(d: Detection, fixes: ReadonlySet<FixId>): CodeFiles {
  const files = FILES[d.codeKind];
  return files.map((f) => ({
    name: files.length === 1 && d.codeFileName ? d.codeFileName : f.name,
    lines: assembleOne(f.src, d, fixes),
  }));
}

/** Lines added by one fix across every file, with one line of context per hunk. */
export function diffFor(d: Detection, fixes: ReadonlySet<FixId>, fix: FixId): DiffLine[] {
  const out: DiffLine[] = [];
  for (const file of assemble(d, new Set([...fixes, fix]))) {
    const { lines } = file;
    const show = new Set<number>();
    lines.forEach((l, i) => {
      if (l.fix === fix) [i - 1, i, i + 1].forEach((j) => j >= 0 && j < lines.length && show.add(j));
    });
    if (!show.size) continue;
    out.push({ kind: "file", text: file.name });
    let prev = -2;
    [...show].sort((a, b) => a - b).forEach((i) => {
      if (prev >= 0 && i > prev + 1) out.push({ kind: "gap", text: "…" });
      out.push({ kind: lines[i].fix === fix ? "add" : "context", text: lines[i].text, lineNo: i + 1 });
      prev = i;
    });
  }
  return out;
}
