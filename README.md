# Payment Automation Copilot, an AI copilot for building money-movement integrations. A developer describes the payment workflow they want ("pay approved bills from our ERP every Friday"). The Copilot plans the endpoints and writes the code, then does what a generic coding tool can't: it runs the integration through realistic payment scenarios in the sandbox (returns, failed vendor bank verification, rejected approvals, duplicate attempts), reviews it against our payment-safety checklist, and becomes the fast path to production access. It works inside the developer's editor (Claude Code, Cursor) through our MCP tools, not only in the portal.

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
| **The Pitch** | M6 | [x] | `06-the-pitch/` |

---

## The Bet (M1)

**What we're building, for whom, why now.**

- **Product:** Payment Automation Copilot, an AI copilot for building money-movement integrations. A developer describes the payment workflow they want ("pay approved bills from our ERP every Friday"). The Copilot plans the endpoints and writes the code, then does what a generic coding tool can't: it runs the integration through realistic payment scenarios in the sandbox (returns, failed vendor bank verification, rejected approvals, duplicate attempts), reviews it against our payment-safety checklist, and becomes the fast path to production access. It works inside the developer's editor (Claude Code, Cursor) through our MCP tools, not only in the portal.
- **AI Value Archetype:** Copilot (augments developers). Its strongest moment is close to an Oracle: it surfaces payment failures the developer didn't know to test for.
- **Vulnerability Scores:** _(add: Moat _/5 · Data _/5 · Platform _/5)_
- **Top Risk:** The moat rests on a policy decision that hasn't been made yet: tying production access to the Copilot's safety review. If the review is optional, developers skip it; if it's mandatory but slow, they route around it through unified APIs.
- **Confidence:** M
- **Prototype:** https://mecca2.github.io/ai-product-strategy/
- **Kill Criteria:** Stop or reframe the bet if any of these happen: - **Adoption:** in a 30-day pilot, fewer than 40% of developers who start a build finish simulation and safety review.…

→ Details: [`01-the-bet/`](01-the-bet/)

---

## The Moat (M2)

**Why this won't get copied in 6 months.**

- **Data Flywheel Score:**
- **Weakest Loop:** Domain Context (2/5). Each new workflow (getting paid, vendor sync) or new software starts nearly from scratch, which is exactly where a vertical competitor like Ramp or a unified API like Unified.to can match Payment Automation Copilot by covering one workflow well.
- **Top Encroachment Threat:** Claude Code / Microsoft Copilot
- **Encroachment Defense:** Tag every scenario, fix and post-launch incident by failure type (duplicate payment, returned payment, stale approval, vendor bank change, out-of-order status), not by workflow.…
- **Vendor Portability:** Partial. Built to be portable and OpenRouter removes single-vendor lock-in, but there's no eval harness yet, so a 48-hour swap isn't proven.

→ Details: [`02-the-moat/`](02-the-moat/)

---

## The Margin (M3)

**Will this make money or bleed it?**

- **Gross Margin (current):**
- **Gross Margin (AI-adjusted):**
- **Pricing Model:** outcome-based
- **Pricing Today → Tomorrow:** API access is free; Payment Automation Copilot earns on payments moved → Free to build, $99 per live integration per month (includes monitoring)
- **Total AI COGS / unit:**
- **Cascading Strategy:** Triage: Haiku-class; frontier: Fable 5.2; ratio 65% / 20% / 15%
- **Net Margin Shift:** - Δ margin %: +10 pts · Δ gross $: $800 → $49 per integration per month
- **Break-even at:**

→ Details: [`03-the-margin/`](03-the-margin/)

---

## The Contract (M4)

**Why users will trust a probabilistic system.**

- **Reliability Target:** 95% (catches 19 of 20 seeded payment bugs)
- **Golden Dataset:** 10 rows, 3 adversarial
- **Confidence UX:** combine all three: show uncertainty, tiered confidence, and a human-in-loop trigger. This code moves real money, and a bug means a vendor paid twice or not at all, so the product leans cautious: it never presents a guess…
- **HITL Architecture:** **Trigger:** confidence <50%, a failed safety check, a live incident with no clear cause, or a hard-rule hit (rows 8–10). **Reviewer:** payments engineer on call · weekdays 8 to 6 ET, PagerDuty after hours for live payment incidents.…
- **Failure Mode Coverage:** *What failure mode did your partner find that you missed?*

→ Details: [`04-the-contract/`](04-the-contract/)

---

## The Guardrails (M5)

**What breaks when this scales, and what compounds.**

- **Compounding System:** **Purpose:** Map which loops learn, which just scale, and where the gap creates vulnerability.
- **Governance Posture:** - **Covers:** every AI feature in the Copilot: planning and writing integration code, payment test scenarios and fixes, Copilot chat, the Launch Plan, live monitoring alerts and incident root cause, and the Copilot's too…
- **Autonomy Boundaries:** | Decision | Level |
- **Escalation Triggers:** 1. Confidence < 50% on a fix or incident root cause.
- **Audit Cadence:** | Cadence | What we review | Owner |
- **Shadow AI Audit (user-side):**
- **Agent Boundaries:** - **Builder agent:** can plan and write code in the sandbox. Can't touch production or real credentials. Approval: the developer. - **Test agent:** can run sandbox scenarios and propose fixes.…
- **Regulatory Exposure:** - **Regimes:** EU AI Act, GDPR and CCPA (vendor and payee details), NACHA rules for ACH payments, SOC 2.

→ Details: [`05-the-guardrails/`](05-the-guardrails/)

---

## The Pitch (M6)

**How you get this funded, shipped, and adopted.**

- **Horizon 1 (Now):**
- **Horizon 2 (Next):**
- **Horizon 3 (Bet):**
- **Board Narrative:** **The case:**
- **Ask:** ## M1 Baseline vs. Now
- **Key Strategic Change:**

→ Details: [`06-the-pitch/`](06-the-pitch/)
