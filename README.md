# My AI Product Strategy

> A living strategy built across 6 sessions. Each module adds one component. By Module 6, this repo IS your strategy — version-controlled, board-ready, portable.

---

## Strategy at a Glance

| Component | Module | Status | Key Artifact |
|-----------|--------|--------|-------------|
| **The Bet** | M1 | [ ] | `01-the-bet/` |
| **The Moat** | M2 | [ ] | `02-the-moat/` |
| **The Margin** | M3 | [ ] | `03-the-margin/` |
| **The Contract** | M4 | [ ] | `04-the-contract/` |
| **The Guardrails** | M5 | [ ] | `05-the-guardrails/` |
| **The Pitch** | M6 | [ ] | `06-the-pitch/` |

---

## The Bet (M1)

**What we're building, for whom, why now.**

- **Product:** Payment Automation Copilot, the AI core of the BILL Builder Platform for building, testing and safely launching money-movement integrations
- **AI Value Archetype:** Copilot
- **Vulnerability Scores:** Moat 4/5 · Data 4/5 · Platform 3/5 (1 = pain · 5 = strong)
- **Requirement:** Model-agnostic. All AI calls go through OpenRouter (or an equivalent router), never one vendor's API directly, so any model can be swapped in.
- **Top Risk:** The moat depends on BILL tying production access to the Copilot's safety review, a policy decision not yet made
- **Confidence:** M
- **Prototype:** [mecca2.github.io/ai-product-strategy](https://mecca2.github.io/ai-product-strategy/) (built from the spec in [`01-the-bet/prototype.md`](01-the-bet/prototype.md))
- **Kill Criteria:** Stop or reframe if fewer than 40% of pilot developers finish simulation and review within 30 days, time to production drops less than 30% after 60 days, or the review misses more than 1 in 20 seeded payment bugs

→ Details: [`01-the-bet/`](01-the-bet/)

---

## The Moat (M2)

**Why this won't get copied in 6 months.**

- **Data Flywheel Score:** 12/20 (Correction 3 · Preference 3 · Domain Context 2 · Network 4)
- **Weakest Loop:** Domain Context. Fix: organize scenarios and fixes by failure type, not workflow, so what's learned in bill pay carries into getting paid and vendor sync
- **Competitive Position:** [describe axes + placement]
- **Encroachment Defense:**
- **Vendor Portability:** Ready / Partial / Locked

→ Details: [`02-the-moat/`](02-the-moat/)

---

## The Margin (M3)

**Will this make money or bleed it?**

- **Gross Margin (current):**
- **Gross Margin (AI-adjusted):**
- **Pricing Model:**
- **Cascading Strategy:**
- **Break-even at:**

→ Details: [`03-the-margin/`](03-the-margin/)

---

## The Contract (M4)

**Why users will trust a probabilistic system.**

- **Reliability Target:**
- **Golden Dataset:** __ rows, __ adversarial
- **Confidence UX:** [approach]
- **HITL Architecture:**
- **Failure Mode Coverage:**

→ Details: [`04-the-contract/`](04-the-contract/)

---

## The Guardrails (M5)

**What breaks when this scales — and what compounds.**

- **Compounding System:** [describe feedback loops]
- **Governance Posture:** [approach]
- **Shadow AI Status:** __ tools found, __ triaged
- **Agent Boundaries:**
- **Regulatory Exposure:**

→ Details: [`05-the-guardrails/`](05-the-guardrails/)

---

## The Pitch (M6)

**How you get this funded, shipped, and adopted.**

- **Horizon 1 (Now):**
- **Horizon 2 (Next):**
- **Horizon 3 (Bet):**
- **Board Narrative:** [1-sentence thesis]
- **Key Metric:**

→ Details: [`06-the-pitch/`](06-the-pitch/)
