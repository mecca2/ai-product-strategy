export function Header() {
  const today = new Date().toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric", year: "numeric" });
  return (
    <header className="flex h-14 shrink-0 items-center justify-between border-b border-slate-800 bg-slate-950 px-5">
      <div className="flex items-center gap-3">
        <h1 className="text-[15px] font-semibold tracking-tight text-slate-50">BILL Integration Copilot</h1>
        <span className="rounded-full bg-amber-500/15 px-2 py-0.5 text-xs font-semibold text-amber-300 ring-1 ring-amber-500/30">Sandbox</span>
        <span className="text-xs text-slate-400">Prototype · all data and AI output is mocked</span>
      </div>
      <p className="text-sm text-slate-300">{today}</p>
    </header>
  );
}
