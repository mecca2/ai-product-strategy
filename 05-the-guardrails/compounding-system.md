# Compounding System Design

## Feedback Loops

**Purpose:** Map which loops learn, which just scale, and where the gap creates vulnerability.

### Loop 1: Recursive Learning

| Field | Entry |
|-------|-------|
| Input | Failed sandbox tests, fixes developers apply, edit or reject, and live payment incidents the review missed |
| Output | New golden rows and test scenarios, fixes pre-applied on the next build for that company, tuned prompts and confidence thresholds |
| Compounds? | Y |
| Status | designed, not yet live |
| Why | Every correction has an owned path to the golden set through the HITL review. Caveat: in Claude Code and Cursor we only see our tool calls, so edits developers make afterward are lost. |

### Loop 2: Cross-Domain Transfer

| Field | Entry |
|-------|-------|
| Input | Tests and fixes learned in AP pay, and fixes learned on one ERP (e.g. NetSuite) |
| Output | Starting tests for getting paid and vendor sync, and suggested fixes for other ERPs |
| Compounds? | N |
| Status | broken |
| Why | Everything is organized by workflow, so a returned payment learned in AP payment isn't reused when a developer builds getting paid. Each new workflow or ERP starts close to zero. |

### Loop 3: Network Intelligence

| Field | Entry |
|-------|-------|
| Input | Anonymized fixes from every integration, and payment outcomes across our network: returns, failed bank verifications, vendor bank changes, fraud patterns |
| Output | A shared scenario library ranked by how often each fix is needed, and a bad bank change flagged once protects every customer paying that vendor |
| Compounds? | Y |
| Status | designed, not yet live |
| Why | Each new integration makes the next company's review catch more. Caveat: volume is small, and the data only keeps flowing if production access runs through the review. |

### Live diagnostic

| Metric | Value |
|--------|-------|
| Loops mapped | 3 |
| Loops designed to compound | 2 (Loops 1 and 3); none observed yet |
| Designed / Broken / Missing | 2 / 1 / 0 |
| System health | **Moderate, on paper.** The two compounding loops are designed around real payments, but nothing is live. Loop 2 is broken, so every new workflow starts over. |

### The Freeze Test
*Freeze your model for 3 months, about one frontier cycle. Do you still win?*

**Yes, if the review is required and the loops work as designed.** The advantage doesn't come from the model. Pass/fail comes from the sandbox and the safety checklist, and those keep getting better with a frozen model because every integration adds tests and every live payment adds outcomes. The risk is policy, not the model: if we don't require the review for production access, the data stops flowing and a better frontier model closes the gap.

**Real moat to name:** (1) our payment rails and production access, (2) a sandbox and scenario library built from real payment failures, (3) our network view of returns, bank changes and fraud across businesses and vendors, (4) a versioned golden set that proves an integration is safe to the customer's controller or auditor. Items 2 to 4 only hold if production access runs through the review.

## Broken loop

**Broken loop identified by partner:** Loop 2, Cross-Domain Transfer. Tests and fixes are filed by workflow, so what we learn in bill pay doesn't carry into getting paid, vendor sync or a new ERP. This is the gap a competitor attacks first, because they only need to cover one workflow well.

**Fix plan (what changes Monday morning):**
1. Tag every test, fix and incident by failure type (duplicate payment, returned payment, stale approval, bank change, out-of-order webhook) instead of by workflow.
2. Keep one shared scenario library keyed by failure type that bill pay, getting paid and vendor sync all pull from.
3. When a new workflow or ERP build starts, load every matching scenario from the library automatically.
4. A fix learned on one ERP is offered as a suggested fix on the others, and only becomes a golden row once it passes in the sandbox.
5. Owner: the Copilot PM plus one payments engineer, with a weekly 30-minute review.
6. Success measures, reviewed monthly: share of a new workflow's first tests that came from another workflow (target 50%), bugs caught on the first build of a new workflow, and repeat-failure rate.

## Context Connectivity

**How does knowledge flow across teams and domains?**
Sandbox test results show which fixes developers need. Payments engineers review low-confidence and failed cases and turn corrections into golden rows. Live monitoring catches returns and webhook errors after launch. Our payment ops and risk teams see returns, bank changes and fraud across the network. Flow is strongest from sandbox tests to the golden set, and weakest from our payment operations back to the Copilot.

**Where does it silo?**
- Our payment ops and fraud data (returns, bank changes) sit in risk systems and don't reach the scenario library.
- Developer support tickets stay in the support tool and aren't linked to specific Copilot suggestions.
- Bill pay and getting paid keep separate tests, so a fix in one never reaches the other (Loop 2 is broken).
- In Claude Code and Cursor we only see our tool calls, not the code developers change afterward.
- Returns arrive days after a payment and aren't always traced back to the integration or fix that caused them.
- Payments API changes don't automatically update the golden set, so tests can lag the API.

## Governance Policy

**Policy for:** Payment Automation Copilot v1 (pilot)

**Scope:**
- **Covers:** every AI feature in the Copilot: planning and writing integration code, payment test scenarios and fixes, Copilot chat, the Launch Plan, live monitoring alerts and incident root cause, and the Copilot's tools when called from Claude Code or Cursor.
- **Excludes:** the payment rails themselves (covered by the payments compliance and risk policy), and the developer's own AI tools in their editor.

**Autonomy boundaries:**

| Decision | Level |
|----------|-------|
| Write the plan and code in the sandbox | 🟢 auto |
| Apply a fix in the sandbox | 🟢 auto |
| Sort live monitoring alerts and notify AP | 🟢 auto |
| Grant production access | 🟡 human approval (every automatic check must pass first, then a payments engineer approves within one business day) |
| Deploy a fix to a live integration | 🟡 human approval (on-call payments engineer) |
| Send a payment or change vendor bank details | 🔴 never auto |
| Override a failed safety check | 🔴 never auto |

**Escalation triggers:**
1. Confidence < 50% on a fix or incident root cause.
2. Any safety check fails when production access is requested.
3. A vendor's bank details changed in the last 7 days.
4. Payment data (bill memo, vendor name) contains text that reads like an instruction.
5. Anyone asks to skip or weaken a safety check.
6. Live returns or webhook errors run above 2x the 7-day average.
7. The developer asks for a human.



**Audit cadence:**

| Cadence | What we review | Owner |
|---------|----------------|-------|
| Continuous | Latency, error rates and live payment incidents | On-call payments engineer |
| Weekly | Eval vs. golden set + seeded bugs, hallucination rate | Copilot PM |
| Monthly | Drift trend, rejected fixes, new golden rows, model and routing choices | Eval lead |
| Quarterly | Access logs, data handling and the escalation log | Head of risk and compliance |

**Regulatory exposure (EU AI Act / other):**
- **Regimes:** EU AI Act, GDPR and CCPA (vendor and payee details), NACHA rules for ACH payments, SOC 2.
- **Risk tier:** limited. The Copilot doesn't make credit or eligibility decisions about people, but users talk to it in chat, so it must be clear they're working with AI.
- **Controls:** every control starts as unverified. Change it to live or planned only when the owner confirms it and links evidence.

| Control | Status | Owner | Evidence |
|---------|--------|-------|----------|
| Only sandbox data in prompts, bank numbers masked | Unverified | _To be named_ | |
| No training on customer data | Unverified | _To be named_ | |
| Zero-retention terms with model providers | Unverified | _To be named_ | |
| Rule-based checks decide pass/fail, never the model | Unverified | _To be named_ | |
| Credentials in a secrets vault, never in prompts or code | Unverified | _To be named_ | |
| Every payment action logged for audit | Unverified | _To be named_ | |
| DPIA on file | Unverified | _To be named_ | |

### What breaks at 10x
Human review breaks first. Every launch and live fix needs a person, and reviewers work weekdays 8 to 6 ET.

| Trigger | Response |
|---------|----------|
| Approval wait passes one business day for a week | Add a reviewer, or pause new pilot signups |
| Review takes more than 30 minutes per integration per month | Find the top reason and automate it. At $99, 30 minutes uses up nearly all the profit. |
| A type of simple integration has 50 approvals in a row with no changes and no incidents | Ask risk to consider sampling that type instead of reviewing every one |
| Live incidents outside business hours | PagerDuty, with the integration's payments paused until a person looks |

## Agent Topology
- **Builder agent:** can plan and write code in the sandbox. Can't touch production or real credentials. Approval: the developer.
- **Test agent:** can run sandbox scenarios and propose fixes. Can't mark a test as passed (the rule-based checks do). Approval: the safety checklist.
- **Launch Plan agent:** can draft the Launch Plan. Can't grant production access. Approval: the developer approves the plan. A payments engineer grants production access after every check passes.
- **Monitoring agent:** can sort live alerts, open incidents and propose fixes. Can't deploy code or send payments. Approval: on-call payments engineer.

## Shadow AI Audit

**Goal:** Surface at least 5 AI workarounds users have built around the product, classify the signal (workflow / trust / capability / pricing gap), then decide: build, partner, or ignore.

| # | Workaround | Source | Signal | Frequency | $/mo | Decision |
|---|------------|--------|--------|-----------|------|----------|
| 1 | Paste the Copilot's payment code into ChatGPT or Claude to double-check it before going live | User interview | trust | H | $20 | build |
| 2 | Skip the Copilot and have Claude Code or Cursor write the integration straight from the API docs | API pattern | workflow | H | $40 | partner |
| 3 | Move approved bills from the ERP to payments with Zapier/Make, with a ChatGPT step to read each invoice | Zapier/Make | workflow | H | $100 | partner |
| 4 | Paste failed payment and webhook logs into ChatGPT to figure out why a payment was returned | Support ticket | capability | M | $20 | build |
| 5 | Paste a vendor's "new bank details" email into ChatGPT to ask if it looks like fraud | Support ticket | trust | M | $20 | build |
| 6 | Use ChatGPT to write the controller or auditor summary that the integration is safe | Sales call | workflow | M | $20 | build (export from the Launch Plan) |
| 7 | Run invoices through a separate AI OCR tool before they reach bill pay | Forum/Reddit | capability | M | $300 | ignore |
| 8 | Have ChatGPT write a CSV export/import script instead of paying for a real integration | Sales call | pricing | M | $20 | build (free to build already covers it) |

**Pattern assessment**
- Workarounds found: 8
- Build candidates: 5 · Partner candidates: 2 · Ignore: 1
- Adjacent spend: up to ~$460/mo per customer, or ~$160 without invoice OCR, which we chose to ignore. The table adds up to $540, but five rows are probably the same $20 ChatGPT subscription.
- Build items replace only about $20/mo of that spend, so this audit isn't evidence that customers will pay $99.
- **Evidence still needed:** number of users behind each row, dates and quotes.
- Dominant signal: trust + workflow. Users don't trust AI payment code on its own, so they check it somewhere else, and they want it to run where they already work.

**Action plan**
- **Build:** (1) and (5) first: show the sandbox test results and a plain-English explanation with every fix, and flag recent vendor bank changes. Then (4) incident root cause after launch, (6) a one-click audit summary from the Launch Plan, and (8) a simple CSV path in the free tier.
- **Partner:** (2) ship our MCP tools in Claude Code and Cursor so their agent calls our sandbox and safety review before production access. (3) an official Zapier/Make app where the payment step only runs on integrations that passed the review.
- **Ignore + monitor:** (7) invoice OCR is a different job and plenty of tools do it well. Re-evaluate if bad invoice data starts showing up as a top cause of failed payments.

**Roadmap brief**
Audit: 8 workarounds · 5 build · 2 partner · 1 ignore · adjacent spend up to ~$460/mo (~$160 without OCR) · dominant signal: trust.
Users already use AI around us, but they double-check it in ChatGPT because they don't trust it with money. The fix is to show proof (test results, explanations, bank change flags) inside the product, and to meet developers in Claude Code, Cursor and Zapier with the safety review as the required step.
