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

**Thesis (1 sentence):**
Let the non-technical staff of small businesses that run on niche or custom software add our payments to that software themselves, in plain English, so we win payment volume that no one-app-at-a-time integration will ever reach.

**The case:**
1. Why now: Two things changed, and one of them is still a belief. First, AI now lets small businesses build their own one-off apps to run on, so we expect custom software to become far more common among SMBs, and none of it comes with payments. **We have no number for this yet.** It's a belief, and the first test pulls it from our own customer data: at least 20% of SMB customers (or their volume) on niche or custom software, and a higher share among newer customers. Second, AI can now read an app it hasn't seen and turn a plain request into a working setup, so the office manager can do what used to need a developer. Neither was possible at a price an SMB would pay two years ago. Today the only way into this segment is building one integration at a time, and nobody will do that for an app with 40 customers.
2. What's defensible: Be honest about what can be copied. Easy setup can be copied in six months. What can't is (a) our payment network, (b) a shared record for each niche app, covering its fields, custom fields, approvals and recent changes, built from every customer who connects it, and (c) knowing what breaks when those apps change. That record is the moat (M2), and **it is also the weakest part today**: Domain Context scores 2/5, because in a long tail of thousands of apps, each new app starts close to zero. The fix is to learn by kind of app (distribution ERPs store bills alike), so an app nobody has connected starts partly known. The H2 test (PAC-3) checks whether setups on known apps need our help at least 30% less often than first-time setups. Overall moat today: 3/5. It rises to 4/5 only once shared records and monitoring are proven. Nothing in the flywheel is live yet.
3. The economics: **$49 profit on a $99 monthly fee (about 50%)**, but the $49 rests on a $50 cost placeholder that we still have to rebuild with real costs. Model costs are not the risk: if they triple, we lose $1 per customer per month. We have no cost trajectory, only that stress test. **Support is the risk.** About 1.6 hours of support per customer per month wipes out the fee profit, and one hour a week puts us $81 underwater. A customer who makes 10x the payments costs $401 a month on the fee alone, which is covered if we earn about 4 cents or more per payment. **The biggest gap: we don't yet have our own payment revenue numbers**, and payment revenue is supposed to be the larger stream. Until finance gives us those numbers, the business case rests on the fee alone. Getting them is a week-six deliverable, not a footnote.

**The risks:**
1. Trust / failure modes: The front-page story: *"AI sent a small business's vendor payment to a fraudster's bank account"* or *"paid the same vendor twice."* The system is built so this never depends on the AI's judgment. Changing bank details is never automatic. A bank change in the last 7 days, instruction-like text hidden in payment data, or a request to skip a check all stop the launch and call in a person. The owner approves every launch, never the person who set it up, and every launch starts with a trial run of 2 small bills. The bar is to catch 95% of seeded problems, with **zero** missed duplicates, bank changes or wrong amounts. If the catch rate falls below 92%, or one of those is missed, new launches pause automatically. **What's not proven:** the test set is 10 rows today. The 360 seeded problems are H1 work, partner red-team findings aren't recorded, and liability when a test misses something is still with legal.
2. Scale / governance: At 10x, support and app-record upkeep break first, and both grow with the **number of apps**, not the number of customers. That's the structural difference from a normal integration business. Each new app can mean a first customer who calls us, which breaks the 1.6-hour line. Governance is earned, not granted. The AI never approves its own work or decides whether a test passed. Launch limits rise only after 50, then 500, clean launches per app, and drop back after one serious mistake. Open regulatory items: NACHA rules for ACH, SOC 2, and **a money transmission question that legal must answer before launch.**
3. Competitive: The scenario that kills it is niche software vendors adding their own payments (~30% of the value, already happening in the biggest verticals). If they take the large verticals, we're left with the thinnest part of the tail, where no app has enough customers for its shared record to pay off. Two tripwires catch this early. In H1, the Scope kill fires if most pilot sign-ups turn out to run on off-the-shelf software. In H2, PAC-31 stops if by week 6 no app has 3 or more live customers. A second threat, AI agents that work inside any app (~25%, 6–12 months out), is slower but would undercut the easy-setup pitch, which is why we don't count easy setup as the moat.

**The ask:**
**$500K, 3 engineers and 1 PM, for 6 months, released in stages.** The first release covers weeks 0–4 (about $80K pro rata) and buys three yes-or-no answers that cost very little to get: the market sizing is a pull of our own data, the usability test runs on the existing prototype, and the launch policy needs signatures from product, risk and legal. **If any of the three fails, we stop and the rest goes back to the pool.** If all three pass, months 1–3 deliver bill pay live with pilot customers, a measured catch rate on 360 seeded problems, the real cost per setup, our payment revenue per customer, and whether at least 50% of pilots accept $99 at go-live. Months 3–6 test whether shared app records cut setup help by 30%, and decide whether collecting payments (PAC-39) is next. That happens only if at least 60% finish bill-pay setup unaided and volume is up at least 20% after 60 days. We also need one decision from this room: whether launches without an engineer can go ahead, within 30 days of pilot kickoff.
**What gets paused:** _[Not in the strategy. Name the specific bet these 3 engineers and this PM come from before the meeting. This audience will ask, and a blank here loses the room.]_ Also confirm whether $500K covers fully loaded headcount. If it does, very little is left for legal review, pilot support and model costs.

## M1 Baseline vs. Now
*Your 3-sentence AI strategy from Module 1 vs. what you'd say now:*

> The baseline is drafted from the M1 files. Replace it with your original wording if you have it.

**M1 baseline:** Build a Copilot that turns a plain-English payment workflow into tested, production-ready code. It wins because it catches payment failures that generic coding tools miss. Tying production access to its safety review makes it hard to copy.

**Now:** Build a Copilot that lets non-technical SMB staff embed payments in the niche and custom software they run their business on, with no code. It wins by bringing in more payment volume and a monthly fee for keeping payments running as their apps change. It launches without engineers by using fixed tests, owner limits and a trial run, and it earns more freedom as real results come in.

**What changed our minds:** developers can increasingly build this themselves with coding tools. SMB staff can't, and they feel the problem every week. And off-the-shelf software is standard integration work. The Copilot's value is in software built around a business, where nobody else will add payments.
