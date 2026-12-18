# Three-Horizon Roadmap & Board Pitch

> Draft. Metrics are targets, not results. Budget, team and owners still need to be filled in.

## Roadmap

### Horizon 1 — Now (0-3 months)
*Prove that non-technical people can do this alone.*

| Initiative | Metric | Confidence |
|-----------|--------|-----------|
| Size the market from our own customer data | At least 20% of SMB customers (or their volume) run their business on niche or custom software, and the share is higher among newer customers | M |
| Usability test with 10 SMB employees on industry or custom software | 8 of 10 finish setup without help | M |
| Launch approval policy agreed by product, risk and legal | Signed within 30 days of pilot kickoff, including launching without an engineer and liability | M |
| Required tests and seeded problem set | 360 seeded problems; zero missed duplicates, bank changes or wrong amounts | M |
| 30-day bill pay pilot in one or two verticals with many niche apps (such as distribution and construction), plus custom software. No off-the-shelf software | 60% finish setup alone (kill line); target 80%. Half of setups on apps nobody has connected | M |

**Gate to Horizon 2:** the market sizing, the usability test and the policy must all pass. If any fails, stop or reframe.

### Horizon 2 — Next (3-9 months)
*Bets. Requires new capabilities or integrations.*

| Initiative | Metric | Confidence |
|-----------|--------|-----------|
| Paid launch at $99 a month | Under 1 hour of support per customer per month; no more than 5% cancel per month | L |
| Shared records for 25 niche apps, grouped by kind | 70% of setup answers already known for a repeat app; 40% for an app nobody has connected | M |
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

**Thesis (1 sentence):** Payments belong inside the software a business runs on; for niche and custom software nobody can add them one app at a time, so we let the business embed them in plain English and keep them working as the software changes.

### The Case → Bet + Moat

**1. Why invest?** *(from [`01-the-bet/diagnostic.md`](../01-the-bet/diagnostic.md))*
- **The problem:** SMBs run their business in industry or custom software, but payments happen somewhere else. People leave their work to pay, then come back to record it. Embedding payments needs a developer they don't have, and these apps are too niche or too customized for anyone to do it one app at a time.
- **Why now:** two shifts. First, AI makes it easy for SMBs to build one-off apps to run their business, so we believe custom software will become much more common among SMBs, and every new app is one more place without payments. *(A belief; the market-sizing test checks whether the share is growing.)* Second, AI can read an unfamiliar app and turn a plain request into a working setup, so a non-technical employee can do what used to need a developer.
- **What we get:** more payment volume, plus a monthly fee for monitoring and changes.
- **Not for:** simple integrations with off-the-shelf software such as QuickBooks. That's standard integration work.
- **Where we stand:** confidence M. The prototype is mocked and six assumptions are untested. The first two tests: whether at least 20% of our SMB customers run on niche or custom software, and whether 8 of 10 non-technical people can finish setup alone.

**2. Why can't this be copied?** *(from [`02-the-moat/data-flywheel.md`](../02-the-moat/data-flywheel.md) and [`kill-switch.md`](../02-the-moat/kill-switch.md))*
- **What's defensible:** our payment network, a shared record for each niche app (its fields, custom fields, approvals and recent changes), knowing what breaks when those apps change, and being part of daily work. Easy setup alone isn't defensible.
- **Flywheel:** 12/20 on paper (Correction 3 · Preference 3 · Domain Context 2 · Network 4). Nothing is live yet.
- **Weakest loop, and the one the product depends on:** Domain Context (2/5). Each new app starts close to zero. Fix: one shared record per app, patterns learned by kind of app, problems filed by type. Target by end of pilot: 70% of setup answers already known for a repeat app, 40% for an app nobody has connected.
- **Who could copy it (estimates):** niche software vendors adding their own payments (~30%, now for the biggest verticals) · AI agents that can work inside any app (~25%, 6–12 months) · integration tools and local IT contractors (~20%, now) · Ramp and Melio (~10%: they ask people to pay in their own app, not inside the software they run on).
- **Model vendor risk:** partial portability. All calls go through OpenRouter, but there's no eval harness yet to prove a 48-hour swap.

### The Model → Margin

**3. Does the math hold?** *(from [`03-the-margin/cost-curve.md`](../03-the-margin/cost-curve.md))*
- **Two revenue streams:** payment revenue on new volume (the larger opportunity; **our own numbers are still needed**), plus a flat $99 a month per live setup. Paying more bills never raises the fee.
- **Fee margin:** about 50% ($49 on $99), using a $50 cost placeholder that needs rebuilding.
- **Break-even:** about 1.6 hours of support per customer per month uses up the whole fee profit. Support is the real threat, and the first customer on each new app is the most likely to call.
- **Stress tests (fee only):** inference costs 3x: -$1 · one customer makes 10x the payments: -$401, covered if we earn about 4 cents or more per payment · one support hour every week: -$81, which means setup isn't simple enough.
- **Biggest unknown:** keeping app records current. There are thousands of niche apps with few customers each, so upkeep can't be spread across many customers per app.
- **How to size it:** extra profit per customer = $49 + (today's payment revenue × 20% volume lift).

### The Risks → Contract + Guardrails

**4. Trust, failure modes, scale?** *(from [`04-the-contract/golden-dataset.md`](../04-the-contract/golden-dataset.md) and [`05-the-guardrails/compounding-system.md`](../05-the-guardrails/compounding-system.md))*
- **Trust:** 95% of seeded problems caught, with zero missed duplicates, bank changes or wrong amounts. Below 92%, or one of those missed, new launches pause automatically. The Copilot never presents a guess as fact: it proves it, asks one plain question, or stops.
- **Who decides:** the owner approves every launch, never the person who set it up. No engineer reviews launches. The AI never approves its own work or decides whether a test passed.
- **Failure modes:** a vendor paid twice, a fraudulent bank change, or instructions hidden in payment data. Response: ready-made parts only, required tests, owner limits, a trial run of 2 small bills, and changing bank details, raising limits or overriding a failed test are never automatic. One duplicate or misdirected payment drops that app and setup type back to Level 1.
- **Freedom is earned:** limits rise after 50, then 500, clean launches per app and setup type.
- **Scale:** support and app-record upkeep break first, and they grow with the number of apps, not just customers. Triggers: support over 1 hour per customer per month stops new customers until the step is fixed; one app causing over 20% of pauses gets its record rebuilt; apps with under 10 customers that change often use the widget instead.
- **Still open:** liability when a test misses a problem (legal), partner red-team findings, and a money transmission question.

**The ask:** Approve Horizon 1 only: _[budget]_ and _[team]_ for three months, plus a decision on launching without an engineer within 30 days of pilot kickoff. We come back with test results before asking for Horizon 2.

## M1 Baseline vs. Now
*Your 3-sentence AI strategy from Module 1 vs. what you'd say now:*

> The baseline is drafted from the M1 files. Replace it with your original wording if you have it.

**M1 baseline:** Build a Copilot that turns a plain-English payment workflow into tested, production-ready code. It wins because it catches payment failures that generic coding tools miss. Tying production access to its safety review makes it hard to copy.

**Now:** Build a Copilot that lets non-technical SMB staff embed payments in the niche and custom software they run their business on, with no code. It wins by bringing in more payment volume and a monthly fee for keeping payments running as their apps change. It launches without engineers by using fixed tests, owner limits and a trial run, and it earns more freedom as real results come in.

**What changed our minds:** developers can increasingly build this themselves with coding tools. SMB staff can't, and they feel the problem every week. And off-the-shelf software is standard integration work. The Copilot's value is in software built around a business, where nobody else will add payments.
