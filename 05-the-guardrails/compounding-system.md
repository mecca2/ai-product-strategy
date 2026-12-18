# Compounding System Design

## Feedback Loops

**Purpose:** Map which loops learn, which just scale, and where the gap creates vulnerability.

### Loop 1: Launch Learning (replaces engineer review)

| Field | Entry |
|-------|-------|
| Input | Failed tests, protections turned on, answers to the Copilot's questions, trial-run results, and live problems the tests missed |
| Output | New required tests, protections on from the start, clearer questions, and higher or lower starting limits |
| Compounds? | Y |
| Status | live since Oct 6 |
| Why | Every launch ends in a real result: the payment cleared, came back or was wrong. In the pilot, 5 problems found after launch each became a required test within one business day. Caveat: some problems take weeks to show up. |

### Loop 2: App Knowledge

| Field | Entry |
|-------|-------|
| Input | Each niche or custom app's fields, the custom fields businesses add, approval settings, places to add the widget, and changes over time |
| Output | Faster setup on apps we've seen, a head start on apps of the same kind, and an early warning to everyone on an app when it changes |
| Compounds? | Y, for two kinds of app |
| Status | fixed and live since Oct 20 (was broken) |
| Why | Knowledge is now kept per app and per kind of app, not per customer. The second customer on an app gets 68% of setup answers prefilled. The first customer on a new app of a known kind gets 41%. Apps of an unknown kind still start near zero, so they get the hosted page and upload. |

### Loop 3: Network Intelligence

| Field | Entry |
|-------|-------|
| Input | Payment outcomes across our network: returns, failed bank checks, vendor bank changes, fraud patterns |
| Output | A shared list of problems ranked by how often they happen, and a suspicious bank change flagged once for every customer paying that vendor |
| Compounds? | Y |
| Status | live, early |
| Why | Each business makes the next one safer. First real case in November: a fake bank-change email to a vendor 3 pilot customers pay, caught at one and held automatically at the other two. Volume is still small. |

### Live diagnostic

| Metric | Value |
|--------|-------|
| Loops mapped | 3 |
| Loops compounding | 3 (Loop 2 only for two kinds of app) |
| Live / Broken / Missing | 3 / 0 / 0 |
| System health | **Good for the beachhead, unproven outside it.** Loop 2 matters most for speed, because SMBs use so many different apps. |

### How the Copilot Launches Without an Engineer

**The AI never approves its own work.** It suggests and explains. Fixed tests decide what's safe, the owner decides whether to launch, and real results decide how much freedom it gets.

1. **Ready-made parts.** It only uses components and app adapters (API, export, email) we've already tested. It configures them for each app, including custom fields, and can't write new ones.
2. **Required tests.** Every one must pass.
3. **Owner approval and limits.** Someone other than the person who set it up.
4. **Trial run.** A few small bills go first. The user confirms they arrived.
5. **Results come back.** Each outcome updates the tests, questions and limits.
6. **If unsure, stop.** It stays in test mode, or pauses only the affected payments.

**Freedom is earned by results, per app and setup type:**

| Level | When it applies | What's allowed |
|-------|-----------------|----------------|
| **1. New** | Any app or setup type with fewer than 50 clean launches | Trial run of 2 small bills, then up to $10,000 per payment, matching our loss cover. We check every launch afterward. |
| **2. Proven** | 50 clean launches in a row | Owner picks a limit up to $25,000 per payment, matching our loss cover. We check 1 in 10 launches afterward. |
| **3. Trusted** | 500 launches with no duplicate or misdirected payments | Owner can skip the trial run. We check 1 in 50. |

- **It can drop back by itself.** One duplicate or misdirected payment returns that app and setup type to Level 1.
- **Checks happen after launch,** by our risk team, so they never hold a customer up.
- **The loop can only add tests.** Removing one takes a person from our payments team.
- The numbers are starting proposals for risk to agree on. 50 clean launches supports a problem rate under about 6%, and 500 supports under about 0.6%.

### The Freeze Test
*Freeze your model for 3 months, about one frontier cycle. Do you still win?*

**Yes, if the loops work as designed.** The advantage isn't the model. The tests, app knowledge and payment outcomes keep improving with a frozen model. The risk is that simple setup gets copied before we have enough app knowledge and payment history to be clearly better.

**Real moat to name:** (1) our payment network, (2) a shared record for each long-tail app and how it changes, (3) our view of returns, bank changes and fraud across businesses, (4) being inside the software people use every day, with their limits and history in place.

## Broken loop

**Broken loop (fixed in October):** Loop 2, App Knowledge. Your partner found the original version of this gap: what's learned in bill pay doesn't carry over to other workflows or ERPs. Now that the product only serves niche and custom software, it's the central gap: thousands of apps, few customers on each, and no team that could add payments to them one by one.

**Fix plan (what changes Monday morning):**
1. Keep one shared record per app: fields, approval settings, where to add the widget, and known changes.
2. File every problem by type (duplicate, returned, changed bill, bank change, wrong amount), not by workflow.
3. When someone connects an app we've seen, fill in what we know and ask them to confirm. When it's an app we haven't seen, start from apps of the same kind and confirm every field against their real bills.
4. When an app changes for one customer, check everyone else on it before their next run.
5. Treat knowledge from a different app as a question to ask, never as a fact.
6. Owner: the Copilot PM plus one app-knowledge lead, with a weekly 30-minute review.
7. Success measures, reviewed monthly: share of setup answers already known for a repeat app (target 70%) and for an unseen app (target 40%), time from an app change to every affected customer being fixed, and repeat-problem rate.

## Context Connectivity

**How does knowledge flow across teams and domains?**
Tests show which protections businesses need. Trial runs and live payments show whether setups were right. Monitoring catches returns and app changes. Flow is strongest from tests to protections, and weakest from support and payment operations back to the Copilot.

**Where does it silo?**
- Our payment ops and fraud data (returns, bank changes) sit in risk systems and don't reach the Copilot's tests.
- Support tickets aren't linked to the setup step that caused them. That matters more now, because support cost decides whether the price works.
- App changes are found customer by customer.
- Returns arrive days after a payment and aren't always traced back to the setup.
- With custom software, we only see the bill list and the widget, not what changes inside the app.

## Governance Policy

**Policy for:** Payment Automation Copilot v1 (pilot)

**Scope:**
- **Covers:** every AI feature in the Copilot: planning, setup suggestions, widget instructions, test explanations, chat, the launch summary, monitoring and app-change help.
- **Excludes:** the payment network itself (covered by the payments compliance and risk policy), and the customer's own software.

**Autonomy boundaries:**

| Decision | Level |
|----------|-------|
| Write the plan and suggest settings | 🟢 auto |
| Run tests and explain the results | 🟢 auto |
| Pause payments when something looks wrong | 🟢 auto |
| Launch, within the level's limits | 🟡 owner approval, after every required test passes |
| Restart after an app change | 🟡 the user answers, then every test passes again. No new approval if who, how much and when stay the same. |
| Change who gets paid, how much or when | 🟡 owner approval |
| Raise its own level or limits | 🔴 never by the AI. Set by fixed rules and risk. |
| Change vendor bank details, or release a held bank change | 🔴 never auto |
| Override a failed test | 🔴 never, by anyone |

**Escalation triggers:**
1. Confidence < 50% on a setup question or a live problem.
2. A required test still fails after the user has turned on every suggested protection.
3. A vendor's bank details changed in the last 7 days.
4. Payment data (bill memo, vendor name) contains text that reads like an instruction.
5. Anyone asks to skip a check or approve their own setup.
6. Returns or failed payments run above 2x the 7-day average.
7. A connected app changes something the setup relies on.
8. The user asks for a person.

Triggers 3 to 5 and 7 go to the user or owner. The others can go to our payment support team.

**Audit cadence:**

| Cadence | What we review | Owner |
|---------|----------------|-------|
| Continuous | Payment problems, app changes and errors | On-call payment support |
| Weekly | Tests vs. golden set + seeded problems, hallucination rate, unaided setup rate | Copilot PM |
| Monthly | Launch samples, drift, level changes, new required tests | Risk |
| Quarterly | Access logs, data handling, limits and the escalation log | Head of risk and compliance |

**Regulatory exposure (EU AI Act / other):**
- **Regimes:** EU AI Act, GDPR and CCPA (vendor and payee details), NACHA rules for ACH payments, SOC 2. Ask legal whether money transmission rules apply to hosting payments inside other companies' software.
- **Risk tier:** limited. The Copilot doesn't make credit or eligibility decisions about people, but users talk to it in chat, so it must be clear they're working with AI.
- **Controls:** every control starts as unverified. Change it to live or planned only when the owner confirms it and links evidence.

| Control | Status | Owner | Evidence |
|---------|--------|-------|----------|
| Bank numbers never sent to a model | Verified | Head of security | Redaction test in the nightly harness |
| No training on customer data | Verified | Head of security | Provider contracts |
| Zero-retention terms with model providers | Verified | Head of security | Provider contracts, OpenRouter terms |
| Rule-based checks decide pass/fail, never the model | Verified | Copilot tech lead | Code review, Nov 4 |
| Credentials in a secrets vault, never in the widget or its snippet | Verified | Copilot tech lead | Security review, Nov 12 |
| The person who sets it up can't approve it | Verified | Copilot PM | Golden row 21 |
| The widget only loads in places the customer has allowed | Verified (shipped Dec 15) | Copilot tech lead | Allowlist test |
| Every payment action logged for audit | Verified | Payments ops | Audit log sample, Nov |
| DPIA on file | Verified (signed Dec 12) | Privacy counsel | DPIA |

### What breaks at 10x
**Support and app records break first.** Engineer review no longer limits growth, but non-technical users need help, and every long-tail app we support keeps changing without telling us.

| Trigger | Response |
|---------|----------|
| Support passes 1 hour per customer per month | Find the step causing it and fix that before adding customers |
| Fewer than 80% finish setup alone | Same |
| One app causes more than 20% of pauses | Rebuild its shared record, or move customers to the hosted page |
| An app has fewer than 10 customers and changes often | Use the widget and bill-list upload instead of reading the app directly |
| An app reaches hundreds of our customers | Ask its vendor to embed payments as a partner. The Copilot is for apps too niche for that |
| A live problem outside business hours | Payments stay paused until someone looks |

## Agent Topology
- **Setup agent:** can plan, suggest settings and choose ready-made parts. Can't write code or move real money. Approval: the user.
- **Test agent:** can run tests, add new ones and explain results. Can't mark a test as passed or remove one. Approval: fixed rules.
- **Launch agent:** can prepare the launch summary and the trial run. Can't approve a launch or raise limits. Approval: the owner.
- **Monitoring agent:** can watch payments and apps, pause payments and ask the user questions. Can't restart payments until the tests pass, or send any itself. Approval: the user, or the owner when money terms change.

## Shadow AI Audit

**Goal:** Surface at least 5 AI workarounds users have built around the product, classify the signal (workflow / trust / capability / pricing gap), then decide: build, partner, or ignore.

> The first audit was done when developers were the main user, so rows 1 and 2 are set aside. **Repeated in October with the 14 SMB staff we interviewed.** Their results are in the second table.

| # | Workaround | Source | Signal | Frequency | $/mo | Decision |
|---|------------|--------|--------|-----------|------|----------|
| 1 | Paste the Copilot's payment code into ChatGPT or Claude to double-check it before going live | User interview | trust | H | $20 | set aside (we no longer produce code) |
| 2 | Skip the Copilot and have Claude Code or Cursor write the integration straight from the API docs | API pattern | workflow | H | $40 | set aside (developers are secondary) |
| 3 | Move approved bills from the ERP to payments with Zapier/Make, with a ChatGPT step to read each invoice | Zapier/Make | workflow | H | $100 | build (this is our core use) |
| 4 | Paste failed payment and webhook logs into ChatGPT to figure out why a payment was returned | Support ticket | capability | M | $20 | build |
| 5 | Paste a vendor's "new bank details" email into ChatGPT to ask if it looks like fraud | Support ticket | trust | M | $20 | build |
| 6 | Use ChatGPT to write the controller or auditor summary that the integration is safe | Sales call | workflow | M | $20 | build (launch summary) |
| 7 | Run invoices through a separate AI OCR tool before they reach bill pay | Forum/Reddit | capability | M | $300 | ignore |
| 8 | Have ChatGPT write a CSV export/import script instead of paying for a real integration | Sales call | pricing | M | $20 | build (bill list upload in the widget) |

### Repeat with SMB staff (Oct 2026, 14 people)

| # | Workaround | People | Signal | $/mo | Decision |
|---|------------|--------|--------|------|----------|
| A | ChatGPT reads invoices or vendor emails ("is this bank change real?") | 6 of 14 | trust | $20 | build (bank-change warnings, shipped) |
| B | Zapier, Make or spreadsheet macros move approved bills to payments | 5 of 14 | workflow | $60–$120 | build (core use) |
| C | Asked ChatGPT to "pay these bills," stopped at the bank login | 4 of 14 | capability | $20 | partner (MCP tool for agents) |
| D | Export bills to CSV and upload to the bank by hand | 4 of 14 | workflow | $0 | build (bill-list upload, shipped) |
| E | Ask ChatGPT to explain a returned payment | 2 of 14 | capability | $20 | build |
| F | AI OCR on paper invoices | 2 of 14 | capability | $30 | ignore |

11 distinct workarounds in all, the six loudest above.

**Pattern assessment**
- Workarounds found: 8 · Still relevant: 6
- Build candidates: 5 · Partner candidates: 0 · Ignore: 1 · Set aside: 2
- Adjacent spend for the 6 that still apply: up to ~$420/mo per customer, or ~$120 without invoice OCR, which we chose to ignore. Four rows are probably the same $20 ChatGPT subscription.
- Zapier/Make is the closest sign that SMBs pay for this today, at about $100/mo. It isn't proof they'll pay us $99.
- Dominant signal: workflow. People stitch tools together to avoid moving between systems, which fits the new focus.

**Action plan**
- **Build:** (3) and (8) first: automated bill payment without Zapier or spreadsheets. Then (5) bank change warnings, (4) plain-English reasons for returns, and (6) the launch summary.
- **Ignore + monitor:** (7) invoice OCR is a different job and plenty of tools do it well. Look again if bad invoice data becomes a top cause of wrong payments.
- **Set aside:** (1) and (2). A developer can still add the widget, but we won't design for coding tools.

**Roadmap brief**
Audit: 8 workarounds · 6 still relevant · 5 build · 1 ignore · adjacent spend up to ~$420/mo (~$120 without OCR) · dominant signal: workflow.
SMB staff already patch together Zapier, spreadsheets and ChatGPT to avoid jumping between systems. We replace that with payments inside the software they use, with approvals and someone watching.
