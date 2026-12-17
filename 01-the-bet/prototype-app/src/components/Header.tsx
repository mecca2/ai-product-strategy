import { Sparkle } from "./ui";

export function Header() {
  const today = new Date().toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" });
  return (
    <header className="glass sticky top-0 z-30 flex h-[52px] shrink-0 items-center justify-between border-b border-hairline px-5">
      <div className="flex items-center gap-3">
        <span className="flex h-7 w-7 items-center justify-center rounded-[8px] bg-gradient-to-br from-[#0071e3] via-[#8e44ec] to-[#e0457b] text-white shadow-[inset_0_1px_0_rgb(255_255_255/0.3)]">
          <Sparkle className="h-4 w-4" />
        </span>
        <h1 className="text-[15px] font-semibold tracking-[-0.02em] text-ink">Payment Automation Copilot</h1>
        <span className="rounded-full bg-caution-fill/15 px-2 py-0.5 text-[11px] font-semibold text-caution">Test mode</span>
        <span className="text-[12px] text-ink-4">Prototype v3 · all data and AI output is mocked</span>
      </div>
      <p className="text-[13px] text-ink-3">{today}</p>
    </header>
  );
}
