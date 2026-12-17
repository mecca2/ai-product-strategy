# Three-Horizon Roadmap & Board Pitch

> Draft. Metrics are targets, not results. Budget, team and owners still need to be filled in.

## Roadmap

### Horizon 1 — Now (0-3 months)
*Prove that non-technical people can do this alone.*

| Initiative | Metric | Confidence |
|-----------|--------|-----------|
| Usability test with 10 SMB employees | 8 of 10 finish setup without help | M |
| Launch approval policy agreed by product, risk and legal | Signed within 30 days of pilot kickoff, including launching without an engineer and liability | M |
| Required tests and seeded problem set | 360 seeded problems; zero missed duplicates, bank changes or wrong amounts | M |
| 30-day bill pay pilot: QuickBooks Online connector, plus the widget for everything else | 60% finish setup alone (kill line); target 80% | M |

**Gate to Horizon 2:** the usability test and the policy must both pass. If either fails, stop or reframe.

### Horizon 2 — Next (3-9 months)
*Bets. Requires new capabilities or integrations.*

| Initiative | Metric | Confidence |
|-----------|--------|-----------|
| Paid launch at $99 a month | Under 1 hour of support per customer per month; no more than 5% cancel per month | L |
| Shared app records and 5 more connectors | 70% of setup answers already known for a repeat app | M |
| Learning loop raises limits on proven setups | First app and setup type reaches Level 2 (50 clean launches) | M |
| Payment volume | Up at least 20% per customer | L |

### Horizon 3 — Bet (9-18 months)
*Moonshots. High uncertainty, high potential.*

| Initiative | Metric | Confidence |
|-----------|--------|-----------|
| Collecting payments, using the same setup | 30% of bill pay customers add it | L |
| Network-wide alerts when a vendor's bank details change | Fraudulent changes caught before payment | L |
| Guarantee tier: we cover losses when a required test misses a problem | Claims cost less than the fees collected | L |

## Board Pitch

**Thesis (1 sentence):** Small businesses shouldn't need a developer or another system to pay their bills; we put payments inside the software they already use, and keep them working.

**The case:**
1. Why now: AI can turn a plain request into a working setup, so a non-technical employee can do what used to need a developer. Built-in bill pay only covers the accounting system, not the industry and custom software where much of the work happens.
2. What's defensible: our payment network, tested connectors, knowing what breaks in each app, and being part of daily work. Easy setup alone isn't defensible.
3. The economics: more payment volume, plus $99 a month. It works if support stays under about an hour and a half per customer per month. Payment revenue is the larger part and still needs our own numbers.

**The risks:**
1. Trust / failure modes: a vendor is paid twice, with no engineer having reviewed the launch. Response: fixed tests, owner limits, a trial run, and automatic drop-back to the lowest level after one serious mistake.
2. Scale / governance: support and connector upkeep grow with customers. Response: measure support by setup step, and use the widget for less common apps.
3. Competitive: bill pay built into QuickBooks is good enough. Response: ask in the first 10 interviews, and focus on people who also work in industry or custom software.

**The ask:** Approve Horizon 1 only: _[budget]_ and _[team]_ for three months, plus a decision on launching without an engineer within 30 days of pilot kickoff. We come back with test results before asking for Horizon 2.

## M1 Baseline vs. Now
*Your 3-sentence AI strategy from Module 1 vs. what you'd say now:*

> The baseline is drafted from the M1 files. Replace it with your original wording if you have it.

**M1 baseline:** Build a Copilot that turns a plain-English payment workflow into tested, production-ready code. It wins because it catches payment failures that generic coding tools miss. Tying production access to its safety review makes it hard to copy.

**Now:** Build a Copilot that lets non-technical SMB staff automate payments inside the software they already use, with no code. It wins by bringing in more payment volume and a monthly fee for keeping payments running as their apps change. It launches without engineers by using fixed tests, owner limits and a trial run, and it earns more freedom as real results come in.

**What changed our minds:** developers can increasingly build this themselves with coding tools. SMB staff can't, and they feel the problem every week.
