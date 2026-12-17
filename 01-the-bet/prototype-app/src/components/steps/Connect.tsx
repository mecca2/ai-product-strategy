import type { Detection, Platform, Route } from "../../types";
import { SOFTWARE_SUGGESTIONS } from "../../mock/data";
import { Button, Card, MovesMoneyTag, ProgressList, StepHeader } from "../ui";

interface Props {
  platform: Platform;
  onPlatform: (p: Platform) => void;
  progress: string[];
  shown: number;
  connecting: boolean;
  detection: Detection | null;
  onConnect: () => void;
  onNext: () => void;
}

const ROUTES: { route: Route; title: string; body: string; example: string; tint: string; icon: string }[] = [
  { route: "native", title: "Built inside it", body: "If the software runs its own code, the Copilot writes it in that software's language and installs it there.", example: "NetSuite, Salesforce, Business Central", tint: "from-[#0071e3] to-[#5e5ce6]", icon: "M4 5.5A1.5 1.5 0 0 1 5.5 4h9A1.5 1.5 0 0 1 16 5.5v9a1.5 1.5 0 0 1-1.5 1.5h-9A1.5 1.5 0 0 1 4 14.5v-9ZM7.5 8l-1.5 2 1.5 2M12.5 8l1.5 2-1.5 2" },
  { route: "api", title: "Connected through its API", body: "If it doesn't run code but has an API, Payment Automation Copilot hosts the automation and connects to it.", example: "QuickBooks Online, Procore, most SaaS tools", tint: "from-[#30b0c7] to-[#34c759]", icon: "M8 12a3 3 0 0 0 4.2.3l2.3-2.3a3 3 0 0 0-4.2-4.2l-.8.8M12 8a3 3 0 0 0-4.2-.3L5.5 10a3 3 0 0 0 4.2 4.2l.8-.8" },
  { route: "repo", title: "Added to your own app", body: "For software your company built, the Copilot reads the code, matches its language and opens a pull request.", example: "Internal portals and apps", tint: "from-[#af52de] to-[#ff375f]", icon: "M6.5 5.5a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0ZM6.5 14.5a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0ZM16.5 14.5a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0ZM5 7v6M15 13V9.5A2.5 2.5 0 0 0 12.5 7H9m0 0 1.5-1.5M9 7l1.5 1.5" },
];

const ROUTE_LABEL: Record<Route, string> = { native: "Built inside it", api: "Connected through its API", repo: "Added to your own app" };

function Glyph({ d, tint, className = "h-9 w-9" }: { d: string; tint: string; className?: string }) {
  return (
    <span className={`flex shrink-0 items-center justify-center rounded-[10px] bg-gradient-to-br ${tint} text-white shadow-[inset_0_1px_0_rgb(255_255_255/0.25)] ${className}`}>
      <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="h-[18px] w-[18px]" aria-hidden><path d={d} /></svg>
    </span>
  );
}

export function Connect({ platform, onPlatform, progress, shown, connecting, detection, onConnect, onNext }: Props) {
  const name = platform.trim();
  const route = detection ? ROUTES.find((r) => r.route === detection.route)! : null;
  return (
    <div className="animate-fade-in">
      <StepHeader eyebrow="Step 1 · Connect" title="Where do you want Payment Automation Copilot payments to happen?">
        Name any software your team already uses, whether it's an ERP, an industry tool or an app your company built. The Copilot works out how to plug our payment rails into it and picks the right language, so you never have to.
      </StepHeader>

      <Card className="p-7">
        <form onSubmit={(e) => { e.preventDefault(); if (name && !connecting && !detection) onConnect(); }}>
          <label htmlFor="software" className="block px-1 text-[12px] font-medium text-ink-3">Software</label>
          <div className="mt-1.5 flex items-center gap-3">
            <div className="relative min-w-0 flex-1">
              <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden className="pointer-events-none absolute left-4 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-ink-4">
                <circle cx="9" cy="9" r="5.5" /><path d="m13 13 3.5 3.5" />
              </svg>
              <input
                id="software"
                value={platform}
                disabled={connecting}
                onChange={(e) => onPlatform(e.target.value)}
                placeholder="NetSuite, Procore, our vendor portal…"
                autoComplete="off"
                className="h-12 w-full rounded-[14px] bg-black/[0.04] pl-11 pr-4 text-[17px] tracking-[-0.015em] text-ink transition-shadow placeholder:text-ink-4 focus:bg-white focus:shadow-[0_0_0_3px_rgb(0_113_227/0.35)] focus:outline-none disabled:opacity-60"
              />
            </div>
            {!detection && (
              <Button type="submit" disabled={!name || connecting} className="h-12 shrink-0 px-6 text-[15px]">
                {connecting ? "Connecting…" : `Connect ${name || "software"}`}
              </Button>
            )}
          </div>
        </form>
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <span className="px-1 text-[12px] text-ink-4">Try</span>
          {SOFTWARE_SUGGESTIONS.map((sw) => (
            <button
              key={sw}
              type="button"
              disabled={connecting}
              onClick={() => onPlatform(sw)}
              aria-pressed={sw === name}
              className={`rounded-full px-3.5 py-1.5 text-[12.5px] font-medium transition-colors disabled:opacity-50 ${sw === name ? "bg-accent/10 text-accent" : "bg-black/[0.04] text-ink-2 hover:bg-black/[0.07]"}`}
            >
              {sw}
            </button>
          ))}
        </div>

        {!detection && shown > 0 && <ProgressList lines={progress} shown={shown} className="mt-6 border-t border-hairline pt-5" />}
        {!detection && shown === 0 && (
          <p className="mt-6 flex items-center gap-2 border-t border-hairline pt-5 text-[12.5px] text-ink-4">
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-ok-fill" />
            You sign in with your normal account, and an admin approves access once. Everything starts in a test environment, and nothing moves real money.
          </p>
        )}
      </Card>

      {!detection && (
        <>
          <p className="mb-3 mt-10 px-1 text-[13px] font-semibold text-ink-3">Three ways the Copilot plugs in</p>
          <div className="grid grid-cols-3 gap-4">
            {ROUTES.map((r) => (
              <Card key={r.route} className="lift p-5">
                <Glyph d={r.icon} tint={r.tint} />
                <p className="mt-4 text-[15px] font-semibold tracking-[-0.01em] text-ink">{r.title}</p>
                <p className="mt-1 text-[13px] leading-snug text-ink-3">{r.body}</p>
                <p className="mt-3 text-[12px] text-ink-4">{r.example}</p>
              </Card>
            ))}
          </div>
        </>
      )}

      {detection && route && (
        <div className="animate-fade-in mt-5">
          <Card className="overflow-hidden">
            <div className="flex items-start justify-between gap-4 p-7 pb-0">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-ok-fill/12 px-2.5 py-1 text-[12px] font-semibold text-ok">
                  <span className="h-1.5 w-1.5 rounded-full bg-ok-fill" />Connected
                </span>
                <p className="mt-3 text-[22px] font-semibold tracking-[-0.02em] text-ink">{detection.account}</p>
                <p className="text-[13.5px] text-ink-3">{detection.edition} · Source: {detection.discoveredVia}</p>
              </div>
              <span className="flex items-center gap-2 rounded-full bg-black/[0.04] py-1 pl-1 pr-3 text-[12.5px] font-medium text-ink-2">
                <Glyph d={route.icon} tint={route.tint} className="h-6 w-6 rounded-full" />
                {ROUTE_LABEL[detection.route]}
              </span>
            </div>

            <div className="mx-7 mt-6 rounded-[18px] bg-gradient-to-br from-accent/[0.09] via-[#8e44ec]/[0.07] to-[#e0457b]/[0.06] p-6">
              <p className="text-[12px] font-semibold text-accent">The Copilot will build in</p>
              <p className="text-gradient mt-1 text-[34px] font-semibold leading-tight tracking-[-0.025em]">{detection.language}</p>
              <p className="mt-2 max-w-2xl text-[14px] leading-relaxed text-ink-2">
                {detection.route === "native"
                  ? `Detected from your ${detection.platform} account. Everything will run inside ${detection.platform}.`
                  : detection.route === "repo"
                    ? "Detected from your repository. The Copilot writes in the same language and opens a pull request your engineers review."
                    : `${detection.platform} doesn't run custom code, so Payment Automation Copilot hosts the automation and connects to ${detection.platform} through its API.`}
              </p>
            </div>

            <dl className="mt-6 grid grid-cols-2 gap-px border-t border-hairline bg-hairline">
              {[
                ["Where custom code can run", detection.extension],
                ["How it gets installed", detection.installMethod],
                ["What the Copilot found", detection.found.join(" · ")],
              ].map(([k, v]) => (
                <div key={k} className="bg-white px-7 py-4">
                  <dt className="text-[12px] text-ink-4">{k}</dt>
                  <dd className="mt-0.5 text-[14px] text-ink">{v}</dd>
                </div>
              ))}
              <div className="bg-white px-7 py-4">
                <dt className="text-[12px] text-ink-4">Access requested</dt>
                <dd className="mt-1 space-y-1">
                  {detection.access.map((a) => (
                    <p key={a.label} className="flex items-center gap-2 text-[14px] text-ink">
                      {a.label} {a.movesMoney && <MovesMoneyTag />}
                    </p>
                  ))}
                </dd>
              </div>
            </dl>
          </Card>
          <div className="mt-7 flex justify-end">
            <Button onClick={onNext} className="px-5 py-2.5 text-[14px]">Continue</Button>
          </div>
        </div>
      )}
    </div>
  );
}
