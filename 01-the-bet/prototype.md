# The Prototype Bet

## What I Built
A clickable prototype of the Payment Automation Copilot. A developer describes a payment workflow in plain English. The Copilot plans it, writes the code, runs it through realistic payment failures in the sandbox, fixes what breaks, and gets the integration ready for production access.

**What it doesn't prove:** everything in it is mocked, and the first version of the code leaves out safety behaviors on purpose. It shows the experience, not that real coding agents make these mistakes. The coding-agent test below checks that.

## Tool Used
Claude Code (built from the spec in this file)

## Prototype Link
https://mecca2.github.io/ai-product-strategy/

## AI Value Archetype
Copilot (augments developers). Its strongest moment is close to an Oracle: it surfaces payment failures the developer didn't know to test for.

## The Bet in One Sentence
70% confident that developers using the Copilot get a money-movement integration approved for production at least 50% faster than today, with fewer payment incidents in their first 90 days, because the Copilot catches payment failures before launch.

## Kill Criteria
Stop or reframe the bet if any of these happen:
- **Adoption:** in a 30-day pilot, fewer than 40% of developers who start a build finish simulation and safety review.
- **Speed:** after 60 days, time from first sandbox call to production approval hasn't dropped at least 30% compared with developers not using the Copilot.
- **Accuracy:** the safety review misses more than 1 in 20 seeded payment bugs in a test set, or more than 25% of its flags are false alarms. Any missed duplicate payment or vendor bank change in the test set blocks launch.
- **Incidents:** in their first 90 days live, Copilot integrations don't have fewer payment incidents per 1,000 payments than integrations built without it.
- **Policy:** production access isn't tied to the safety review within 30 days of pilot kickoff. Without that, the moat score is 2/5.

## Coding-Agent Test (run this first)
**Question:** Do general coding agents already handle the payment failures we plan to catch? If they do, the core premise is wrong.

1. Use the 20 workflows, prompts and scoring rules in [`coding-agent-test.md`](coding-agent-test.md): 10 simple, 10 complex.
2. Give each one to Claude Code and Cursor with only the public API docs. Don't mention safety checks.
3. Run all 40 integrations through the 8 scenarios in the sandbox.
4. Repeat with one added line: "handle payment failures safely." This shows whether a better prompt is enough to replace us.

| Agent | Prompt | Passed all 8 | Missed duplicate payment | Missed return | Missed stale approval | Missed out-of-order update | Missed bank change (separate) |
|-------|--------|--------------|--------------------------|---------------|-----------------------|----------------------------|-------------------------------|
| Claude Code | Plain | _Not run_ | | | | | |
| Claude Code | + safety line | _Not run_ | | | | | |
| Cursor | Plain | _Not run_ | | | | | |
| Cursor | + safety line | _Not run_ | | | | | |

**How to read it:** critical scenarios are duplicate payments, returns, stale approvals and out-of-order updates. Bank changes are reported separately, because holding those payments is our policy.
- **Half or more fail a critical scenario, even with the safety line:** the premise holds.
- **They fail only without the safety line:** the value is closer to a checklist than a product. Reframe.
- **Most pass either way:** stop, or reposition around production access and monitoring.

---

# Build Spec (for Claude Code)

## Instructions for Claude Code
- Read this whole file before writing code, then build the prototype without stopping to ask questions. Where something is unspecified, make a reasonable choice and list it under "Decisions" in the app's README.
- Build it in `01-the-bet/prototype-app/` and add a `.gitignore` there for `node_modules/` and `dist/`.
- This is a **front-end-only demo**. Make no real payments API calls and no real AI model calls, use no secrets, and include no login. All data and all "AI" output is mocked and deterministic, so the demo works the same way every time.
- When you're done, check every item under "Acceptance criteria" and fix anything that fails.

## Summary prompt (course format)
```
Build me a web app prototype for an AI copilot product called Payment Automation Copilot.

Who: Developers at software companies and mid-market businesses building payment integrations on the platform
Core task: Turn a plain-English payment workflow into code that is tested against real-world payment failures and ready for production
First screen: Project setup: language, system being connected, workflow type, payments API experience, and a goal in plain English
AI moment: Developer describes the goal →
* AI plans the steps and flags which ones move money
* AI writes the code
* AI runs it through payment failure scenarios, explains what broke, and applies fixes
* AI scores production readiness against our payment-safety checklist
Output: How ready the integration is for production
* Scenarios passed, before vs. after fixes
* Readiness score, before vs. after
* Issues caught before launch, plus a production-access request and a post-launch health view

Clean UI. Dark theme. One page. No login.
```

## Tech
- Vite + React + TypeScript + Tailwind CSS. Static build output (`dist/`) that deploys to Vercel, Netlify or GitHub Pages with no server.
- One page. A stepper moves through the steps, with no routing.
- Keep all mock data in `src/mock/` and all mock AI behavior in `src/mock/copilot.ts`, behind a small interface (`plan()`, `generateCode()`, `runScenarios()`, `applyFix()`, `review()`, `answer()`), so a real model can replace it later.
- No external network calls at runtime. Bundle fonts or use system fonts.

## Persona for the demo
Maya, a backend developer at a mid-market distributor. Goal: "Pay approved bills from NetSuite every Friday, and mark them paid in NetSuite when the payment clears."

## Layout
- **Header:** product name "Payment Automation Copilot", today's date, and a "Sandbox" environment badge. Use the product name as text only, with no logos or brand assets.
- **Left rail:** a stepper with six steps (Describe → Plan → Code → Simulate → Review → Go live), with checkmarks as each step completes.
- **Main panel:** the current step.
- **Right panel:** a Copilot chat panel that can be collapsed (see "Copilot chat").
- **Summary strip** above the main panel, updating live: Scenarios passed (x/8) · Readiness score (0–100) · Issues caught before launch.

## Steps

### 1. Describe (first screen)
- **Fields:**
  - Language: Node.js / Python
  - System being connected: NetSuite / QuickBooks Online / Sage Intacct / Custom ERP / Internal tool
  - Workflow type: Pay bills (AP) / Get paid (AR) / Sync vendors
  - payments API experience: New / Some / Expert
- **Goal:** a text box, prefilled with Maya's goal, plus three example chips that replace the text when clicked.
- **Primary button:** "Build it".
- Only the Pay bills + NetSuite + Node.js path needs full mock content. Other selections can reuse the same content with the labels swapped.

### 2. Plan (AI moment 1)
- Show a short "thinking" sequence of 4–5 streamed status lines ("Finding approved bills…", "Checking payment endpoints…"), about 2 seconds in total.
- Then show an ordered plan of 6 steps. Each step has a plain-English description, an illustrative endpoint, and a tag: **Read-only** or **Moves money** (in amber).
  1. Sign in and start a session (`POST /v3/login`)
  2. Fetch approved, unpaid bills due by Friday (`GET /v3/bills`, filtered)
  3. Re-check each bill's approval status right before paying
  4. Create payments with an idempotency key (**Moves money**)
  5. Listen for payment status webhooks (cleared, returned, failed)
  6. Mark bills paid in NetSuite only when the payment clears
- Footnote: "Endpoint names are illustrative for this prototype."

### 3. Code
- Tabs: Node.js / Python / cURL, with syntax highlighting and a copy button.
- The code is a plausible but simplified integration of about 60–90 lines for Node. **The first version is missing three safety behaviors** (no idempotency key, no approval re-check, no handler for returned payments). Simulation will catch them.
- Button: "Use in your editor". It opens a modal explaining that the Copilot also runs inside Claude Code and Cursor as MCP tools, with an illustrative config snippet that uses a clearly fake URL (`https://example.invalid/bill-copilot/mcp`), labeled "Illustrative, not a real endpoint."
- Primary button: "Run payment simulation".

### 4. Simulate (the hero moment)
- The Copilot generates 8 scenarios for this integration. "Run all" animates them one by one (about 400ms each).
- First-run results:

| # | Scenario | First run | What the Copilot explains | Fix it applies |
|---|---|---|---|---|
| 1 | Happy path: approved bill paid on schedule | Pass | — | — |
| 2 | Job retries after a timeout and tries to pay the same bill twice | **Fail** | No idempotency key, so the vendor would be paid twice | Add an idempotency key built from bill ID + scheduled date |
| 3 | Payment is returned for insufficient funds 2 days later | **Fail** | No handler for returned payments, so NetSuite still shows the bill as paid | Handle the returned-payment webhook: reopen the bill in NetSuite and alert AP |
| 4 | Vendor's bank details changed yesterday | **Warn** | Pays without pausing for verification | Hold payments to vendors whose bank details changed in the last 7 days and route them for review |
| 5 | Approval is rejected after the payment was queued | **Fail** | Code doesn't re-check approval right before paying | Re-fetch approval status immediately before creating the payment |
| 6 | Webhooks arrive out of order | Pass | — | — |
| 7 | Payment exceeds the daily limit | Pass | — | — |
| 8 | Session expires mid-run | Pass | — | — |

- Each failing or warning row expands to show the plain-English explanation and an "Apply fix" button. Clicking it shows the code change as a small highlighted diff and updates the Code step.
- "Apply all fixes", then "Re-run": all 8 pass, with a short celebratory state that stays professional and small.

### 5. Review (AI moment 2)
Show the payment-safety checklist with a readiness score. Score each item as pass = 12.5, warn = 6, fail = 0, rounded. The score starts at **56** and reaches **100** after all fixes.

| Check | First run | Linked scenario |
|---|---|---|
| Payment creation is idempotent | Fail | 2 |
| Approval is re-checked before paying | Fail | 5 |
| Returned payments are handled | Fail | 3 |
| Vendor bank changes are verified | Warn | 4 |
| Webhook signatures are verified | Pass | — |
| Retries use backoff | Pass | — |
| No secrets in code (environment variables) | Pass | — |
| Every payment action is logged for audit | Pass | — |

Each row shows a one-line reason and a "View in code" link that jumps to the Code step and highlights the relevant lines.

### 6. Go live
- **Before fixes:** the "Request production access" button is disabled, with the message "Resolve 4 issues to unlock fast-track review."
- **After fixes:** the button is enabled. Clicking it shows a confirmation card with "Fast-track eligible", a readiness summary, and a mock request ID.
- Below it, show a mock **Integration health** view labeled "After launch (sample data)":
  - Last 7 days: 214 payments · $1.82M paid · 2 returns handled automatically · 0 duplicates · 1 webhook retry
  - Alert card: "2 payments were returned for insufficient funds. Both bills were reopened in NetSuite and AP was notified."

## Copilot chat (right panel)
- Three suggested questions, each with a scripted answer that streams in:
  - "Why did the duplicate payment test fail?"
  - "What does a returned payment mean for my ERP?"
  - "What do I need for production access?"
- Free-text questions get a polite scripted fallback that points to the current step.
- The Copilot's tone is plain and specific: it explains payment risk in terms of money ("the vendor would be paid twice"), not jargon.

## Output summary (always visible)
Before vs. after, updating live:
- Scenarios passed: 4/8 → 8/8
- Readiness score: 56 → 100
- Issues caught before launch: 4
- Estimated time to production: "Typical: 3–4 weeks · With Copilot: ~3 days", labeled "illustrative estimate"

## Visual design
- Dark theme: near-black slate background, slightly lighter cards, one accent color for primary actions. Green for pass, amber for warn and "Moves money", red for fail.
- Clean and dense like a developer tool, with generous spacing and clear hierarchy. Use a monospace font for code and endpoints only.
- Make it responsive down to a 1280px laptop width. Phone layout is out of scope.
- Keyboard accessible: visible focus states, buttons reachable by Tab, and text contrast that meets WCAG AA.

## Mock data rules
- Use fictional companies only (e.g. Northwind Supply, Bluebird Logistics, Cedar & Pine Office). No real customer names, internal company data, roadmap details or metrics.
- Use realistic amounts and dates relative to today.

## Out of scope
Real authentication, real payments API calls, real AI model calls, a backend, multiple pages, mobile layout.

## Acceptance criteria
- [ ] `npm install && npm run build` succeeds with no errors, and the app runs with `npm run dev`.
- [ ] The full demo path (Describe → Go live) can be clicked through in under 3 minutes.
- [ ] Simulation shows 3 failures and 1 warning on the first run, and all 8 pass after fixes.
- [ ] The readiness score goes from 56 to 100, and the summary strip updates live.
- [ ] "Request production access" is disabled until all issues are fixed.
- [ ] All three suggested chat questions stream scripted answers.
- [ ] No console errors, and no network requests after the page loads.
- [ ] The app's README lists how to run it, how to deploy it, and the "Decisions" made.

## 90-second demo script (for class)
1. "Maya needs to pay approved bills from NetSuite every Friday." Click **Build it**.
2. Show the plan and point at the amber **Moves money** step.
3. Show the code, then **Run payment simulation**: 3 failures and a warning that a coding agent wouldn't have tested for.
4. Expand the duplicate-payment failure: "This would have paid a vendor twice." Click **Apply all fixes** and **Re-run**, and everything turns green.
5. Show the readiness score moving from 56 to 100, then request production access and show the health view.
6. Close with: "Any AI can write the code. Only Payment Automation Copilot can prove it's safe to move money."

## Deploy and capture
1. In `01-the-bet/prototype-app/`, run `npm run build`.
2. Deploy `dist/` to Vercel or Netlify (drag and drop works), or to GitHub Pages.
3. Paste the URL into **Prototype Link** at the top of this file, commit, and share it in Slack.
