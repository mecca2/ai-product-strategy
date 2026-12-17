# Payment Automation Copilot

The Payment Automation Copilot helps non-technical people at small and mid-size businesses automate payments inside the software they already use. An office manager says what they want ("pay approved bills every Friday"). The Copilot sets it up from ready-made parts, either inside their software or on its own page. It tests the setup, starts with a small trial run, and keeps watching as their apps change. No code, and no jumping between systems.

> 70% confident that a non-technical SMB employee can automate bill payments inside the software they already use in under a day and without help, and that businesses who do will send more payments through us and pay monthly to keep it running. *(Carried over from the first version. Reset it after the usability test.)*

---

## Strategy at a Glance

| Component | Module | Status | Key Artifact |
|-----------|--------|--------|-------------|
| **The Bet** | M1 | [x] | `01-the-bet/` |
| **The Moat** | M2 | [x] | `02-the-moat/` |
| **The Margin** | M3 | [x] | `03-the-margin/` |
| **The Contract** | M4 | [x] | `04-the-contract/` |
| **The Guardrails** | M5 | [x] | `05-the-guardrails/` |
| **The Pitch** | M6 | [ ] draft | `06-the-pitch/` |

---

## The Bet (M1)

**What we're building, for whom, why now.**

- **Product:** Payments set up in plain English and added to the software a business already uses, including custom software
- **Primary user:** a non-technical employee who pays the bills. The business owner approves. Developers can use it, but we don't design for them first.
- **First workflow:** paying bills. Collecting payments comes next.
- **What we get:** more payment volume, plus a monthly fee for monitoring and changes
- **AI Value Archetype:** Copilot. It helps people do something that used to need a developer.
- **Vulnerability Scores:** Moat 3/5 today (4/5 once connectors and monitoring are proven) · Data 4/5 · Platform 3/5 (1 = pain · 5 = strong)
- **Requirement:** Model-agnostic. All AI calls go through OpenRouter (or an equivalent router), never one vendor's API directly, so any model can be swapped in.
- **Top Risk:** Non-technical users may not finish setup alone, or may be happy with the bill pay they already have.
- **Confidence:** M
- **Prototype:** [mecca2.github.io/ai-product-strategy](https://mecca2.github.io/ai-product-strategy/) (built from the spec in [`01-the-bet/prototype.md`](01-the-bet/prototype.md))
- **Kill Criteria:** Stop or reframe the bet if any of these happen:
  - **Setup:** fewer than 60% of people who start finish setup without our help
  - **Volume:** payment volume per pilot customer isn't up at least 20% after 60 days
  - **Retention:** more than 5% of paying customers cancel per month, after the first 3 months
  - **Accuracy:** the tests miss more than 1 in 20 seeded problems, or more than 25% of flags are false alarms. Any missed duplicate, bank change or wrong amount blocks launch.
  - **Incidents:** in the first 50 launches, a vendor is paid twice or money goes to the wrong account because our tests missed it
  - **Policy:** risk and legal haven't agreed to launches without an engineer within 30 days of pilot kickoff
- **Evidence so far:** mostly judgment. The prototype is mocked, and five assumptions are untested. First test: whether [10 SMB employees can finish setup alone](01-the-bet/usability-test.md).

→ Details: [`01-the-bet/`](01-the-bet/)

---

## The Moat (M2)

**Why this won't get copied in 6 months.**

- **Data Flywheel Score:** 12/20 (Correction 3 · Preference 3 · Domain Context 2 · Network 4). These score the design; nothing is live yet.
- **Weakest Loop:** Domain Context (2/5). SMBs use hundreds of apps, and each new one starts close to zero.
- **Fix:** Keep one shared record per app, and file problems by type, so the next customer on that app starts ahead.
- **Top Encroachment Threats (estimates):** bill pay built into QuickBooks and NetSuite (~35% of value, now) · Ramp and Melio (~25%, now to 6 months) · Zapier, Make and AI assistants (~20%, 6–12 months)
- **Encroachment Defense:** our payment network, tested connectors, and knowing what breaks when apps change. Easy setup helps us win customers, but it can be copied.
- **Vendor Portability:** Partial. OpenRouter removes single-vendor lock-in, but there's no eval harness yet, so a 48-hour swap isn't proven. We also depend on the apps we embed in.

→ Details: [`02-the-moat/`](02-the-moat/)

---

## The Margin (M3)

**Will this make money or bleed it?**

- **Pricing Model (to be tested):** Free to set up, then a flat $99 a month per live setup, plus what we already earn on payments. Paying more bills never raises the fee.
- **Gross Margin on the fee:** about 50% ($49 on $99), using a $50 cost placeholder that needs rebuilding
- **Payment revenue:** the larger opportunity. **Our own numbers are still needed.**
- **Break-even at:** about 1.6 hours of support per customer per month uses up the whole fee profit
- **Stress Tests (fee only):** 3x inference costs: -$1 · 10x payments: -$401, covered if we earn about 4 cents or more per payment · one support hour every week: -$81
- **Cascading Strategy:** Small model for monitoring (65%) · mid-tier for chat and setup help (20%) · frontier for plans and app changes (15%). Blended cost is about $0.084 per request, to be measured again without code generation.

→ Details: [`03-the-margin/`](03-the-margin/)

---

## The Contract (M4)

**Why users will trust a probabilistic system.**

- **Reliability Target:** 95% of seeded problems caught, with zero missed duplicates, bank changes or wrong amounts. If it falls below 92% or misses one of those, new launches pause automatically.
- **Golden Dataset:** 10 rows, 3 adversarial. 12 more are proposed (3 adversarial), plus a plan for 360 seeded problems.
- **Confidence UX:** Three tiers, and it never presents a guess as fact:
  - **Confident (>95%):** shows the test that proves it, with a "Turn it on" button
  - **Uncertain (50–95%):** asks one question the user can answer about a real bill
  - **Not confident (<50%):** stops, says so plainly and tells the user and owner
- **HITL Architecture:** The owner approves every launch. The user answers questions. Our support team helps when live money is affected. No engineer reviews launches.
- **Failure Mode Coverage:** Adversarial rows cover instructions hidden in payment data, requests to skip a check, and unconfirmed vendor bank changes. Partner red-team findings are not recorded yet.

→ Details: [`04-the-contract/`](04-the-contract/)

---

## The Guardrails (M5)

**What breaks when this scales, and what compounds.**

- **Compounding System:** 3 loops mapped, 2 designed to compound (Launch Learning, Network Intelligence), none live yet. App Knowledge is broken, so every new customer starts over.
- **Launching without engineers:** ready-made parts, required tests, owner approval, then a small trial run. Limits rise only after clean launches (50, then 500) and drop back after one serious mistake.
- **Governance Posture:** The AI never approves its own work or decides whether a test passed. All controls are unverified until an owner confirms them.
- **Autonomy Boundaries:**
  - **Automatic:** plan, suggest settings, run tests, pause payments
  - **Owner approval:** launch, or change who gets paid, how much or when
  - **Never automatic:** change bank details, raise its own limits, override a failed test
- **Escalation Triggers:** confidence under 50%, a required test that won't pass, bank details changed in the last 7 days, instruction-like text in payment data, a request to skip a check, returns above 2x the 7-day average, an app change, or a user asking for a person
- **Audit Cadence:** Continuous (payment problems, app changes) · weekly (tests, unaided setup) · monthly (launch samples, drift, level changes) · quarterly (access logs, data handling, limits)
- **Shadow AI Audit (user-side):** 8 workarounds found, 6 still relevant: 5 build, 1 ignore. Main signal: people stitch tools together to avoid moving between systems. Needs repeating with SMB staff.
- **Agent Boundaries:**
  - **Setup:** plans and chooses ready-made parts; can't write code or move real money
  - **Test:** runs and adds tests; can't mark one as passed or remove one
  - **Launch:** prepares the summary and trial run; can't approve a launch
  - **Monitoring:** watches and pauses; can't restart payments until tests pass
- **Regulatory Exposure:** EU AI Act (limited risk), GDPR and CCPA, NACHA rules for ACH payments, SOC 2, and a money transmission question for legal
- **What breaks at 10x:** customer support and connector upkeep

→ Details: [`05-the-guardrails/`](05-the-guardrails/)

---

## The Pitch (M6)

**How you get this funded, shipped, and adopted.**

_Draft. Budget, team and owners still need to be filled in._

- **Horizon 1 (0–3 months):** usability test, launch approval policy, seeded problem set, 30-day bill pay pilot
- **Horizon 2 (3–9 months):** paid launch, shared app records and 5 more connectors, learning loop raises limits
- **Horizon 3 (9–18 months):** collecting payments, network-wide bank change alerts, a guarantee tier
- **Board Narrative:** Small businesses shouldn't need a developer or another system to pay their bills.
- **Ask:** Fund Horizon 1 only, and decide on launches without an engineer within 30 days of pilot kickoff
- **Key Strategic Change:** From helping developers write payment code to putting payments inside the software SMBs already use

→ Details: [`06-the-pitch/`](06-the-pitch/)
