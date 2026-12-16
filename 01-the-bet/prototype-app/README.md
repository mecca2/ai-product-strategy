# Payment Automation Copilot: clickable prototype

A front-end-only demo, first built from the spec in [`../prototype.md`](../prototype.md) and since extended for non-technical users.

Someone who doesn't write code (the demo persona is Maya, an AP manager) names **any software** where they want payments to happen. The Copilot works out how to plug our payment rails into it, and picks the language itself, using one of three routes:

| Route | When | What the Copilot does | Examples in the demo |
|---|---|---|---|
| **Built inside it** | The software runs its own code | Writes in that software's language and installs it there | NetSuite (SuiteScript 2.1), Salesforce (Apex + Flow), Business Central (AL) |
| **Connected through its API** | No in-product code, but an API and webhooks | Payment Automation Copilot hosts the automation (Node.js) and connects through the software's API | QuickBooks Online, Sage Intacct, and **any other name you type** (e.g. Procore, ServiceTitan) |
| **Added to your own app** | Software the company built itself | Reads the repo, matches its language, and opens a pull request with the module, migration and tests | "Our own app" (or any name with "our", "internal", "in-house" or "custom") |

It then plans the workflow from plain English and builds the components. It sets them up in a test environment, tests them against payment failure scenarios and fixes what breaks. Once the safety review scores 100, it goes live: installing in production, switching on the hosted automation, or sending the pull request to engineers.

Flow: **Connect → Describe → Plan → Build → Test → Review → Go live.**

**Everything is mocked and deterministic.** There are no payments API calls, no AI model calls, no secrets, no login, and no network requests after the page loads. Companies, vendors and amounts are fictional, and endpoint names are illustrative.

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

Connect NetSuite (the Copilot detects SuiteScript 2.1); for contrast, show Procore (API route) or "Our own app" (pull request route) → Continue → Build it → point at the amber **Moves money** step → Build it in NetSuite (7 components) → Install in sandbox and test (3 fails, 1 warn) → open scenario 2 → Fix all → Re-run (8/8) → Continue to review (56 → 100) → Continue to go live → Install in production.

## Where things live

| Path | What it is |
|---|---|
| `src/mock/copilot.ts` | The mock Copilot behind a small interface: `detect()`, `plan()`, `generateCode()`, `runScenarios()`, `applyFix()`, `review()`, `install()`, `answer()`. Swap in a real model and real platform connectors here. |
| `src/mock/data.ts` | Platform detections (language, install method, components), plan steps, scenarios, checklist, sandbox bills and health data. |
| `src/mock/code/ss_*.txt` | SuiteScript 2.1 templates installed in NetSuite: scheduled payment run, status listener (Suitelet) and shared Payment Automation Copilot client. |
| `src/mock/code/hosted_automation.txt` | Node.js automation that Payment Automation Copilot hosts for platforms with no in-product code. `@@begin fix=… tags=…` / `@@end` markers in every template say which lines each fix adds and which checklist item they belong to. |
| `src/mock/code.ts` | Assembles each file for the applied fixes and builds the multi-file diffs shown in Test. |
| `src/components/` | Layout (header, stepper, summary strip, chat) and one component per step. |

## Decisions

### No-code extension

- **The Copilot picks the language, not the user.** It comes from the connected platform. The Language and payments API experience fields are gone.
- **Any software, not a fixed list.** The Connect step is a free-text field with quick picks. Five systems have pre-built profiles (`discover()` in `src/mock/data.ts`). Names that suggest in-house software get the pull request route. Every other name gets the API route, with a sample "discovered from public developer docs" profile. The real product would read the vendor's docs, marketplace or OpenAPI spec to decide.
- **Pre-built profiles:** NetSuite has full SuiteScript content. Salesforce and Business Central have their own detection, components and install steps, but the code preview reuses the NetSuite version, with a note saying the real product writes Apex + Flow or AL. Detection details are illustrative, not verified against each vendor's current capabilities.
- **Software with no API at all** (a fourth route, such as payment links or file import) is out of scope for the demo.
- **Code is behind a "For your IT team" toggle.** The Build step leads with the parts to be installed, in plain English. Fix diffs on the Test step are behind "Show the code change (for IT)".
- **Installs happen in two stages.** "Install in sandbox and test" runs the scenarios in a test environment. Production install unlocks only when all 8 pass and the score is 100, which keeps the original policy bet (production access tied to the safety review).
- **The admin step stays.** A platform admin approves the connection once. For platforms that run code inside them, that admin also adds the Payment Automation Copilot credentials to the platform's secrets vault. Nothing in the demo collects credentials.
- **Time estimate:** "3–4 weeks → Same day", labeled illustrative.
- **Workflow type** is shown as detected from the goal. The example chips set it.
- **Changing the software name** after connecting resets everything that came after Connect.

### Original build

Choices made where the original spec was silent:

- **Stack:** Vite 8, React 19, TypeScript 5.9, Tailwind CSS 4 (via `@tailwindcss/vite`). No other runtime dependencies. System fonts only.
- **Syntax highlighting** is a small regex tokenizer (`components/highlight.tsx`) rather than a library, to keep the bundle small and offline.
- **Scores reflect verified results.** Applying a fix updates the code and shows a diff immediately, but the scenario row shows "Fix applied · re-run to verify" and the readiness score and scenario count only change after a re-run. The Review step warns when fixes are unverified.
- **Summary strip before simulation** shows "—" for scenarios, score and issues, since nothing has been measured yet. After fixes it shows before → after (4/8 → 8/8, 56 → 100). "Issues caught before launch" counts first-run failures and warnings (4).
- **"Install in sandbox and test"** moves to the Test step and starts the run automatically the first time. "Re-run" is available after that.
- **Scenario 2 starts expanded** after the first run, since it's the moment the demo script points at.
- **Partial fixes score proportionally** with the spec's weights (e.g. one fix → 69), rounded to the nearest whole number.
- **Clicking "Build it" again** resets everything downstream (fixes, tests, install). Other workflow types reuse the AP content.
- **Goal example chips** also set the workflow type to match the example.
- **"See where it's handled"** (was "View in code") jumps to the Build step, opens the right file and highlights the relevant lines: indigo when the check is implemented, amber (with a "missing" banner) around where the behavior should be when it isn't.
- **Stepper navigation:** any step already reached can be revisited by clicking it. Checkmarks appear when you move forward from a step with its primary button, when all 8 scenarios pass, and when production access is requested.
- **Chat** streams answers at about 250 characters per second. The production-access answer includes the live scenario count and score. Free text gets a scripted fallback that names the current step.
- **Sample data:** the sandbox bills table in Plan and the recent payments in the health view use fictional vendors and dates relative to today. The request ID (`PRA-SBX-24817`) is fixed so the demo is repeatable.
- **Layout** has a 1280px minimum width, per the spec. Phone layout is out of scope.
- **Accessibility:** visible focus rings, native buttons and form controls, tab roles for code languages, an Escape-dismissable modal that takes focus, `aria-live` on the summary strip, plan stream and chat, and reduced-motion support.
