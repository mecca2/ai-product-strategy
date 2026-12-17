# Three-Horizon Roadmap & Board Pitch

> Draft. Metrics are targets, not results. Budget, team and owners still need to be filled in.

## Roadmap

### Horizon 1 — Now (0-3 months)
*Prove the premise and settle the policy before building much.*

| Initiative | Metric | Confidence |
|-----------|--------|-----------|
| Coding-agent test: do Claude Code and Cursor already handle payment failures? | 50% or more of agent-built integrations fail a critical scenario | M |
| Production access policy agreed by product, risk and legal | Signed within 30 days of pilot kickoff, including the aggregator rule and liability | M |
| Eval harness and seeded bug set | 300 seeded bugs; zero missed duplicate payments or bank changes | M |
| 30-day pilot for bill pay, NetSuite first | 40% of started builds finish simulation and review | M |

**Gate to Horizon 2:** the first two must pass. If either fails, stop or reframe.

### Horizon 2 — Next (3-9 months)
*Bets. Requires new capabilities or integrations.*

| Initiative | Metric | Confidence |
|-----------|--------|-----------|
| Shared scenario library organized by failure type | 50% of a new workflow's first scenarios come from another workflow | M |
| Paid launch at $99 plus usage | Gross margin of 50% or more *including* engineer review | L |
| Safety review for aggregators, starting with Zapier or Unified.to | First aggregator's integrations go through the review | L |

### Horizon 3 — Bet (9-18 months)
*Moonshots. High uncertainty, high potential.*

| Initiative | Metric | Confidence |
|-----------|--------|-----------|
| Network-wide alerts when a vendor's bank details change | Fraudulent changes caught before payment | L |
| Guarantee tier: we cover losses when a required check misses a bug | Claims cost less than the fees collected | L |

## Board Pitch

**Thesis (1 sentence):** Any AI can write payment code; we can be the one that proves it's safe to move money, because we run the rails, the sandbox and production access.

**The case:**
1. Why now: developers already build with Claude Code and Cursor, and early signals suggest they don't trust AI code with real payments.
2. What's defensible: our rails, production access and payment outcomes. This holds only if the review is required, including for aggregators.
3. The economics: a volume bet, not a margin bet. We need about 16 Copilot integrations to match one services integration's profit in year one, and about 4 after that. Payment revenue is extra and not yet modeled.

**The risks:**
1. Trust / failure modes: an approved integration pays a vendor twice. Response: zero misses allowed on critical bugs, a person approves every launch, and liability is settled before launch.
2. Scale / governance: engineer review grows with launches and uses up the margin. Response: cap review time and automate the top causes.
3. Competitive: coding agents get good enough, or aggregators bypass the review. Response: test the first in week one; close the second in the policy.

**The ask:** Approve Horizon 1 only: _[budget]_ and _[team]_ for three months, plus a decision on the production access policy within 30 days of pilot kickoff. We come back with test results before asking for Horizon 2.

## M1 Baseline vs. Now
*Your 3-sentence AI strategy from Module 1 vs. what you'd say now:*

> Drafted from the M1 files. Replace it with your original wording if you have it.

**M1 baseline:** Build a Copilot that turns a plain-English payment workflow into tested, production-ready code. It wins because it catches payment failures that generic coding tools miss. Tying production access to its safety review makes it hard to copy.

**Now:** The product is the proof that an integration is safe, not the code. The moat is conditional: it depends on a required review that also covers aggregators. The economics depend on volume and very little human review, so we test the premise, the policy and the price before we scale.
