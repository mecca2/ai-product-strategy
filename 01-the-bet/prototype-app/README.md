# BILL Integration Copilot: clickable prototype

A front-end-only demo built from the spec in [`../prototype.md`](../prototype.md). A developer describes a payment workflow in plain English, and the Copilot plans it, writes the code, runs it through payment failure scenarios, applies fixes, scores production readiness, and unlocks a production-access request.

**Everything is mocked and deterministic.** There are no BILL API calls, no AI model calls, no secrets, no login, and no network requests after the page loads. Companies, vendors and amounts are fictional, and endpoint names are illustrative.

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # type-checks, then writes static files to dist/
npm run preview    # serves dist/ locally
```

## Deploy it

`npm run build` produces a static `dist/` folder with relative asset paths, so it works at a domain root or under a subpath.

- **Netlify:** drag `dist/` onto app.netlify.com/drop.
- **Vercel:** `npx vercel` from this folder (framework: Vite, output: `dist`), or import the repo and set the root directory to `01-the-bet/prototype-app`.
- **GitHub Pages:** publish the contents of `dist/` to a `gh-pages` branch, or use a Pages workflow that runs `npm ci && npm run build` in this folder and uploads `dist/`.

Then paste the URL into **Prototype Link** in `../prototype.md`.

## 90-second demo path

Build it → point at the amber **Moves money** step → Write the code → Run payment simulation (3 fails, 1 warn) → expand scenario 2 → Apply all fixes → Re-run (8/8) → Continue to review (56 → 100) → Continue to go live → Request production access.

## Where things live

| Path | What it is |
|---|---|
| `src/mock/copilot.ts` | The mock Copilot behind a small interface: `plan()`, `generateCode()`, `runScenarios()`, `applyFix()`, `review()`, `answer()`. Swap in a real model here. |
| `src/mock/data.ts` | Plan steps, scenarios, checklist, sandbox bills, health data, chat copy inputs. |
| `src/mock/code/*.txt` | Code templates for Node.js, Python and cURL. `@@begin fix=… tags=…` / `@@end` markers say which lines each fix adds and which checklist item they belong to. |
| `src/mock/code.ts` | Assembles code for the applied fixes and builds the diffs shown in Simulate. |
| `src/components/` | Layout (header, stepper, summary strip, chat) and one component per step. |

## Decisions

Choices made where the spec was silent:

- **Stack:** Vite 8, React 19, TypeScript 5.9, Tailwind CSS 4 (via `@tailwindcss/vite`). No other runtime dependencies. System fonts only.
- **Syntax highlighting** is a small regex tokenizer (`components/highlight.tsx`) rather than a library, to keep the bundle small and offline.
- **Scores reflect verified results.** Applying a fix updates the code and shows a diff immediately, but the scenario row shows "Fix applied · re-run to verify" and the readiness score and scenario count only change after a re-run. The Review step warns when fixes are unverified.
- **Summary strip before simulation** shows "—" for scenarios, score and issues, since nothing has been measured yet. After fixes it shows before → after (4/8 → 8/8, 56 → 100). "Issues caught before launch" counts first-run failures and warnings (4).
- **"Run payment simulation"** moves to the Simulate step and starts the run automatically the first time. "Re-run" is available after that.
- **Scenario 2 starts expanded** after the first run, since it's the moment the demo script points at.
- **Partial fixes score proportionally** with the spec's weights (e.g. one fix → 69), rounded to the nearest whole number.
- **Changing the setup and clicking "Build it" again** resets everything downstream (fixes, simulation, request). Other systems and workflow types reuse the NetSuite AP content with the system name swapped into the plan, code, explanations and alerts.
- **Goal example chips** also set the workflow type to match the example.
- **"View in code"** jumps to the Code step in the language chosen on the first screen and highlights the relevant lines: indigo when the check is implemented, amber (with a "missing" banner) around where the behavior should be when it isn't.
- **cURL tab** shows the request sequence by hand. It reflects the idempotency, approval and bank-change fixes. The returned-payment fix is server-side, so it only appears in Node.js and Python.
- **Stepper navigation:** any step already reached can be revisited by clicking it. Checkmarks appear when you move forward from a step with its primary button, when all 8 scenarios pass, and when production access is requested.
- **Chat** streams answers at about 250 characters per second. The production-access answer includes the live scenario count and score. Free text gets a scripted fallback that names the current step.
- **Sample data:** the sandbox bills table in Plan and the recent payments in the health view use fictional vendors and dates relative to today. The request ID (`PRA-SBX-24817`) is fixed so the demo is repeatable.
- **Layout** has a 1280px minimum width, per the spec. Phone layout is out of scope.
- **Accessibility:** visible focus rings, native buttons and form controls, tab roles for code languages, an Escape-dismissable modal that takes focus, `aria-live` on the summary strip, plan stream and chat, and reduced-motion support.
