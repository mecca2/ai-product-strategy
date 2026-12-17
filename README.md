# Payment Automation Copilot

An AI copilot for building money-movement integrations. A developer describes the payment workflow they want ("pay approved bills from our ERP every Friday"). The Copilot plans the endpoints and writes the code, then does what a generic coding tool can't: it runs the integration through realistic payment failures in the sandbox, reviews it against a payment-safety checklist, and becomes the fast path to production access. It works inside the developer's editor (Claude Code, Cursor) through MCP tools, not only in the portal.

> 70% confident that developers using the Copilot get a money-movement integration approved for production at least 50% faster than today, with fewer payment incidents in their first 90 days, because the Copilot catches payment failures before launch.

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

- **Product:** Payment Automation Copilot, an AI copilot for building, testing and safely launching money-movement integrations
- **AI Value Archetype:** Copilot (augments developers). Its strongest moment is close to an Oracle: it surfaces payment failures the developer didn't know to test for.
- **Vulnerability Scores:** Moat 4/5 if the review is required, 2/5 today · Data 4/5 · Platform 3/5 (1 = pain · 5 = strong)
- **Requirement:** Model-agnostic. All AI calls go through OpenRouter (or an equivalent router), never one vendor's API directly, so any model can be swapped in.
- **Top Risk:** The moat rests on a policy decision that hasn't been made yet: tying production access to the Copilot's safety review. If the review is optional, developers skip it; if it's mandatory but slow, they route around it through unified APIs.
- **Confidence:** M
- **Prototype:** [mecca2.github.io/ai-product-strategy](https://mecca2.github.io/ai-product-strategy/) (built from the spec in [`01-the-bet/prototype.md`](01-the-bet/prototype.md))
- **Kill Criteria:** Stop or reframe the bet if any of these happen:
  - **Adoption:** in a 30-day pilot, fewer than 40% of developers who start a build finish simulation and safety review
  - **Speed:** after 60 days, time from first sandbox call to production approval hasn't dropped at least 30%
  - **Accuracy:** the review misses more than 1 in 20 seeded payment bugs, or more than 25% of its flags are false alarms. Any missed duplicate payment or bank change blocks launch.
  - **Incidents:** in their first 90 days live, Copilot integrations don't have fewer payment incidents than integrations built without it
  - **Policy:** production access isn't tied to the safety review within 30 days of pilot kickoff
- **Evidence so far:** mostly judgment. The prototype is mocked, and four core assumptions are untested. First test: whether Claude Code and Cursor already handle these payment failures.

→ Details: [`01-the-bet/`](01-the-bet/)

---

## The Moat (M2)

**Why this won't get copied in 6 months.**

- **Data Flywheel Score:** 12/20 (Correction 3 · Preference 3 · Domain Context 2 · Network 4). These score the design; nothing is live yet.
- **Weakest Loop:** Domain Context (2/5). Each new workflow (getting paid, vendor sync) or new software starts nearly from scratch, which is where a competitor can match us by covering one workflow well.
- **Fix:** Tag every scenario, fix and post-launch incident by failure type (duplicate payment, returned payment, stale approval), not by workflow, so what's learned in bill pay carries over.
- **Top Encroachment Threats (estimates):** Claude Code / Microsoft Copilot (~35% of value, 6–12 months) · Workato, Zapier and Unified.to (~25%, 3–6 months) · Ramp (~20%, 3–6 months)
- **Encroachment Defense:** Require the safety review before going live, including for integrations built through aggregators like Unified.to. Ramp runs its own rails, so this doesn't stop it. The sandbox, payment outcomes and production access can't be copied from outside.
- **Vendor Portability:** Partial. OpenRouter removes single-vendor lock-in, but there's no eval harness yet, so a 48-hour swap isn't proven.

→ Details: [`02-the-moat/`](02-the-moat/)

---

## The Margin (M3)

**Will this make money or bleed it?**

Per live integration per month:

- **Gross Margin (current):** 40% ($800 on $2,000, when our engineers build and monitor the integration)
- **Gross Margin (AI-adjusted):** 50% ($49 on $99)
- **Net Margin Shift:** +10 points in year one, but gross profit per integration falls from $800 to $49. From year two, services margin is 60%, so the gain disappears.
- **Break-even at:** about 16x more live integrations to match services gross profit in year one, about 4x after that
- **Pricing Model (to be tested):** Subscription plus usage. Free to build, then $99 per live integration per month, including monitoring and average usage, with a charge above that. Today, API access is free and we earn on payments moved.
- **Total AI COGS / unit:** $50/month (monitoring, build cost spread over 12 months, hosting). Engineer review and abandoned builds aren't included yet.
- **Stress Tests (flat $99):** 3x inference costs: -$1 · 10x user: -$401 · one hour of engineer review: -$41. The usage charge fixes the 10x case.
- **Cascading Strategy:** Small model for alerts (65%) · mid-tier for chat and test scenarios (20%) · frontier for new code and live incidents (15%). Blended cost is about $0.084 per request.

→ Details: [`03-the-margin/`](03-the-margin/)

---

## The Contract (M4)

**Why users will trust a probabilistic system.**

- **Reliability Target:** 95% of seeded payment bugs caught, with zero missed duplicate payments or bank changes. If it falls below 92% or misses one of those, every production request gets a full engineer review.
- **Golden Dataset:** 10 rows, 3 adversarial. 10 more are proposed (3 adversarial), plus a plan for 300 seeded bugs.
- **Confidence UX:** Three tiers, and it never presents a guess as a fix:
  - **Confident (>95%):** shows the sandbox test that proves the fix, with an "Apply fix" button
  - **Uncertain (50–95%):** labels it a suggestion, says what it can't confirm, and asks a clarifying question
  - **Not confident (<50%):** suggests no fix, keeps money-moving steps locked, and escalates
- **HITL Architecture:** An on-call payments engineer reviews anything under 50% confidence, failed safety checks, live incidents with no clear cause, and hard-rule hits. Every correction becomes a new golden row.
- **Failure Mode Coverage:** Adversarial rows cover instructions hidden in payment data, requests to skip a safety check, and unverified vendor bank changes. Partner red-team findings are not recorded yet.

→ Details: [`04-the-contract/`](04-the-contract/)

---

## The Guardrails (M5)

**What breaks when this scales, and what compounds.**

- **Compounding System:** 3 loops mapped, 2 designed to compound (Recursive Learning, Network Intelligence), none live yet. Cross-Domain Transfer is broken, so every new workflow starts over. System health: moderate.
- **Governance Posture:** One policy covers every AI feature in the Copilot, including its tools in Claude Code and Cursor. The model never decides pass/fail; rule-based checks do. All controls are unverified until an owner confirms them.
- **Autonomy Boundaries:**
  - **Automatic:** write code and apply fixes in the sandbox, sort live alerts, notify AP
  - **Human approval:** grant production access, deploy a fix to a live integration
  - **Never automatic:** send a payment, change vendor bank details, override a failed safety check
- **Escalation Triggers:** confidence under 50%, a failed safety check at launch, vendor bank details changed in the last 7 days, instruction-like text in payment data, a request to skip a check, returns or webhook errors above 2x the 7-day average, or a developer asking for a human
- **Audit Cadence:** Continuous (latency, errors, incidents) · weekly (evals, hallucinations) · monthly (drift, rejected fixes, routing) · quarterly (access logs, data handling, escalations)
- **Shadow AI Audit (user-side):** 8 workarounds found and triaged: 5 build, 2 partner, 1 ignore. Main signal: users don't trust AI payment code until they've checked it elsewhere.
- **Agent Boundaries:**
  - **Builder:** writes code in the sandbox; can't touch production or real credentials
  - **Test:** runs scenarios and proposes fixes; can't mark a test as passed
  - **Launch Plan:** drafts the plan; can't grant production access
  - **Monitoring:** sorts alerts and proposes fixes; can't deploy code or send payments
- **Regulatory Exposure:** EU AI Act (limited risk), GDPR and CCPA, NACHA rules for ACH payments, SOC 2
- **What breaks at 10x:** human review. Every launch and live fix needs a person, and 30 minutes a month uses up nearly all the profit on an integration.

→ Details: [`05-the-guardrails/`](05-the-guardrails/)

---

## The Pitch (M6)

**How you get this funded, shipped, and adopted.**

_Draft. Budget, team and owners still need to be filled in._

- **Horizon 1 (0–3 months):** run the coding-agent test, settle the production access policy, build the eval harness, run a 30-day bill pay pilot
- **Horizon 2 (3–9 months):** shared scenario library, paid launch, safety review for aggregators
- **Horizon 3 (9–18 months):** network-wide bank change alerts, a guarantee tier
- **Board Narrative:** Any AI can write payment code. We can be the one that proves it's safe to move money.
- **Ask:** Fund Horizon 1 only, and decide the production access policy within 30 days of pilot kickoff
- **Key Strategic Change:** The product is the proof that an integration is safe, not the code

→ Details: [`06-the-pitch/`](06-the-pitch/)
