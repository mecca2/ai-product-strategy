# Three-Horizon Roadmap & Board Pitch

> Draft. Metrics are targets, not results. Budget, team and owners still need to be filled in.

## Roadmap



### Horizon 1, Ship (0-4 weeks)
*Prove that non-technical people can do this alone.*

| Initiative | Strategy Component | Why it ships now | Confidence |
|---|---|---|---|
| Size the market from our own customer data | Bet | Tests the "Scope" kill criterion: at least 20% of SMB customers (or their volume) run on niche or custom software, and the share is higher among newer customers. | M |
| Usability test with 10 SMB employees on industry or custom software | Bet | The first test the bet names: 8 of 10 finish setup without help. | M |
| Eval harness and OpenRouter routing | Margin | Proves the 48-hour model swap (vendor portability is only "Partial" today) and measures the real cost of the small, mid-tier and frontier model mix. | M |
| Required tests and 360 seeded problems | Contract | The "Accuracy" kill criterion can't be measured without them: zero missed duplicates, bank changes or wrong amounts. | M |
| Launch policy signed by product, risk and legal (NACHA, money transmission, SOC 2) | Guardrails | The "Policy" kill criterion: signed within 30 days of pilot kickoff, including launches without an engineer and liability. | M |
| PAC-2 Pick or type your software | Bet | The first step of setup. Nothing can be tested without it. | H |
| PAC-4 Detect and confirm custom fields | Bet | Custom fields are what make niche and custom apps different. The bet fails if we can't read them. | M |
| PAC-5 Bill-list upload for apps with no API | Bet | Covers the part of the long tail that has no API. Simple file upload, no new technology. | M |
| PAC-6 Explain when software is out of scope | Bet | Measures the "Scope" kill criterion and stops QuickBooks users from muddying the pilot data. | H |
| PAC-8 Describe what you want in plain English | Bet | This is the product itself. A Copilot can't exist without it. | H |
| PAC-9 Six-step plan, money step marked | Contract | Shows the user what will happen before any money moves, which is how the system earns trust. | H |
| PAC-10 Flag instructions hidden in payment data | Guardrails | One of the escalation triggers and an adversarial golden row. It blocks launch. | H |
| PAC-12 Inside the app or its own page | Bet | "Embedded" is the claim that sets the product apart. The hosted page is the fallback. | M |
| PAC-13 Step-by-step guide to add payments | Bet | Needed for the "60% finish setup unaided" kill criterion. The steps for apps we haven't seen before are the weakest part. | M |
| PAC-14 Copy-paste snippet with no secrets | Bet | The cheapest way to embed, and keeping secrets out of it is required. | H |
| PAC-15 Ready-written message for the app admin | Bet | Gets around the case where the user isn't the app's admin. Small to build. | M |
| PAC-17 Run 12 payment tests on your own bills | Contract | This is what delivers the 95% reliability target. Nothing launches without it. | H |
| PAC-18 One-click protections with proof | Contract | The "Confident" tier of the confidence design: a test that proves it, then "Turn it on." | H |
| PAC-19 Ask one question when unsure | Contract | The "Uncertain" tier. Stops the Copilot from guessing with money. | H |
| PAC-20 Safety score and review checklist | Contract | Gives the owner what they need to approve. It could be simplified, but it's required for launch. | M |
| PAC-22 Owner approval with limits | Guardrails | Owner approval for every launch, and the person who set it up can't approve it. Nothing goes live without this. | H |
| PAC-23 Trial run of 2 small bills | Guardrails | The "small trial run" in the launch steps. Required by the "first 50 launches" incidents criterion. | H |
| PAC-24 Launch summary to share | Contract | Gives the owner or their accountant a record to review, which helps them trust a launch with no engineer involved. | M |
| PAC-28 Same-day alerts for returned payments | Guardrails | Returned payments are one of the escalation triggers. Vendors calling first erodes trust. | H |
| PAC-29 Stop and escalate unexplained problems | Guardrails | The "Not confident" tier, and the support step whenever live money is affected. | H |
| PAC-33 Ask the Copilot anything | Margin | Support hours are the margin risk (about 1.6 hours a month uses up the fee profit). Chat answers questions so support doesn't have to. | M |
| PAC-34 Copilot memory of how we pay | Moat | Starts the Preference loop, so the second setup is faster. | M |

**Gate to Horizon 2:** the market sizing, the usability test and the launch policy must all pass. If any fails, stop or reframe.

### Horizon 2, Validate (1-3 months)
*Bets. Requires new capabilities or integrations.*

| Initiative | Strategy Component | Hypothesis | Kill Criteria | Confidence |
|---|---|---|---|---|
| PAC-3 Start from a shared app record | Moat | Setups on an app we already have a record for need our help much less often than first-time setups. | If by week 6 setups on known apps don't need our help at least 30% less often than first-time setups, we stop. | M |
| PAC-27 Pause and guided fix when the app changes | Moat | Most app changes can be fixed with one plain question, with no developer or support needed. | If by week 6 more than 1 in 3 app-change pauses need a developer or our support, we stop and reprice. | L |
| PAC-35 Patterns from similar apps | Moat | Learning by kind of app means a never-seen app starts partly known. This fixes the weakest loop (Domain Context, 2/5). | If by week 6 users confirm fewer than 70% of the suggestions drawn from similar apps, we stop. | L |
| PAC-31 Warn every business on an app | Moat | When one customer's app changes, checking the others prevents repeat breakages. | If by week 6 no app has 3 or more live customers, there is nothing to protect, so we stop. | M |
| PAC-25 Limits that grow with clean launches | Guardrails | Clean launches are a safe signal for raising limits automatically. | If by week 8 no single app has reached 50 clean launches, we park it because there is nothing to promote. | M |
| PAC-30 Everyday changes in plain English | Margin | Users making their own changes justifies the monthly fee without adding support hours. | If by week 6 fewer than 30% of live customers make a change, or changes create support tickets, we stop. | M |
| PAC-37 Free setup, then $99 a month per live setup | Margin | Flat pricing converts, and support stays under the break-even point. | If by week 6 fewer than 50% of pilots who finish setup accept $99 at go-live, or support goes over 1.6 hours per customer per month, we stop and reprice. | M |
| Rebuild the cost model and get our payment revenue numbers | Margin | The fee still makes money once the $50 cost placeholder is replaced with measured costs, and payment revenue is the larger stream. | If by week 6 the measured cost per live setup is over $70 (fee margin under 30%) and payment revenue doesn't cover the gap, we stop and reprice. | M |

### Horizon 3, Explore (3-6 months)

*Moonshots. High uncertainty, high potential.*

| Initiative | Strategy Component | What must be true first | Confidence |
|---|---|---|---|
| PAC-39 Collect payments with the same setup | Bet | Bill pay passes its "Setup" and "Volume" kill criteria: at least 60% finish setup unaided, and volume is up at least 20% after 60 days. | L |
| PAC-40 Network-wide vendor bank change alerts | Moat | Enough vendors are shared across customers, and legal approves sharing data between customers. | M |
| PAC-41 Guarantee tier | Contract | The miss rate has been measured across hundreds of live launches with zero critical misses, and an insurer or our balance sheet can cover losses. | L |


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
