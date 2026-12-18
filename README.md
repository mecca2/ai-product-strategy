# Payment Automation Copilot

The Payment Automation Copilot embeds payments in the software small and mid-size businesses use to run their business: industry systems, heavily customized ERPs and apps built just for them. Payments become part of that software, instead of a separate system people leave their work to use. These apps are too niche or too customized for anyone to add payments to them one at a time, so a non-technical employee does it with the Copilot. An office manager says what they want ("pay approved bills every Friday"). The Copilot works out how their software stores bills, sets payments up from ready-made parts, tests it, starts with a small trial run, and keeps watching as the software changes. No code, and no jumping between systems.

**Not what it's for:** simple integrations with off-the-shelf software such as QuickBooks or Xero. Those are standard integration work. The Copilot is for software that's niche, customized or built for one business, where nobody can add payments one app at a time.

> 75% confident that a non-technical SMB employee can automate bill payments inside the niche or custom software their business runs on, in under a day and without help, and that businesses who do will send more payments through us and pay monthly to keep it running. *(Was 70%. Raised after the usability test, 14 interviews and the first 60-day pilot reads. Not higher, because retention data doesn't exist yet and first-time apps still need help 40% of the time.)*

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

- **Product:** Payments embedded in the software an SMB runs its business on, set up in plain English. Built for niche, customized and custom software that can't be served one app at a time. Simple off-the-shelf integrations, such as QuickBooks, are not what it's for.
- **Where we start:** two kinds of app, distribution/wholesale ERPs and construction job costing. Together they're 35% of the niche segment, and each kind stores bills in similar ways, so what we learn on one app carries to the next. Every other niche or custom app gets the hosted payment page and bill-list upload from day one, with no app-specific work from us.
- **Why now:** AI makes it easy for SMBs to build their own one-off business apps, and it lets a non-technical employee set payments up without a developer. Our own data backs the first part: 31% of SMB customers who joined in the last 2 years run on niche or custom software, against 24% of older customers. The gap holds within each sales channel (29% vs. 23% for direct sign-ups), so it isn't a change in channel mix. 44% of owners with an app built since 2024 say AI tools helped build it. Those custom apps get the hosted page and bill-list upload, and both custom-app setups in the pilot finished without our help that way.
- **Primary user:** a non-technical employee at a business that runs on niche or custom software, who today leaves that software to make payments somewhere else. The business owner approves. Developers can use it, but we don't design for them first.
- **Workflows:** paying bills first. Collecting payments second. Its build starts in July 2027 only if bill pay passes its June reads. A 25-customer beta runs from October, and it opens to every live customer in January 2028 if the beta passes. Both run on the same app records, because a business's bills and invoices sit in the same app.
- **What we get:** more payment volume, a monthly fee for monitoring and changes, and from 2028, margin on the money our customers collect
- **Business impact:** four lines, kept separate.
  - **Fee profit:** $58 a month per live setup, or about $55 blended once the $49 tier and the partner's first-year share are mixed in.
  - **Payment margin:** in the pilot, volume per customer rose a median 24% at day 60, against 3% for a matched group of 40 customers. We count only the 21-point difference. Our net margin is about 55% of payment revenue, after rail, interchange and check costs. So an existing customer adds about $23 a month, and a new customer, all of whose payments are new to us, adds about $110.
  - **Retained margin:** when a customer's industry app adds its own payments, they leave us at 2.3x the normal rate (14% a year vs. 6%). A Copilot customer already has payments inside that app, from us. It's small, about $80K a year by 2029, so it's left out of the P&L below. The bigger defensive lever is the partner right of first refusal (see M2).
  - **Collections margin, from 2028:** the biggest line once it's live.
    - Pilot businesses invoice a median $185K a month from the same apps, according to their app exports. Almost all of it comes back as checks and bank transfers we never touch.
    - In Nov–Dec we ran a concierge test: we added a pay link by hand to invoices from 4 pilot businesses. 41% of invoice dollars came back through the link within 6 weeks, and 38% of that was by card.
    - We plan on 33% through the link, about $61K a month. At a blended net margin of 0.42% (ACH 0.15%, card 0.85% after interchange, both from finance), that's about $256 a month.
    - It costs $26 a month to serve: AI and monitoring $8, a card loss and chargeback reserve $12, support $6. That leaves about **$230 a month per customer who turns it on**.
    - We assume 40% turn it on within 12 months of launch. 9 of the 12 pilot businesses asked for it unprompted, and 4 of the 6 we invited ran the test. Across all customers, that's about $92 a month.
  - **What that's worth per customer:** about **$81 a month** for an existing customer, and about $168 for a new one, before collections. With collections, it's about $173 and $260, counting the 40% who turn it on.
  - **Adoption funnel, measured on non-applicants:** on Oct 13 we showed the in-product prompt to a random 300 of the 1,360 beachhead customers. It was a test, not one of the rollout rounds. All three steps below are observed, as of Dec 15.

    | Step | Result | Rate |
    |---|---|---|
    | Started setup within 3 weeks | 42 of 300 | 14% |
    | Finished setup | 30 of 42 | 71% |
    | Paying at day 30 (of the 24 who'd reached it) | 17 of 24 | 71% |
    | **Paying, per prompt** | | **about 7%** |

    Rollout prompts start after change detection ships on Mar 15. We assume each round converts less than the one before: 7%, then 5%, then 3.5%. Sales calls to people who stalled add about 4 points. The 300 from the test are prompted again with everyone else. That makes about 20% of all 1,360 paying by year end, with the 17 who already pay counted inside the 20%. The downside is one round only: 7%.
  - **Paying customers at end of 2027:**

    | Source | Reachable base | Base case | Downside |
    |---|---|---|---|
    | Existing, beachhead app kinds | ~1,360 (segment, minus apps that already have payments, beachhead kinds only) | 20% → 270 | 7% → 95 |
    | Existing, other niche apps (hosted page and upload) | ~2,520 | 3% → 75 | 1% → 25 |
    | New, via the 2 partner vendors | ~1,640 of their customers who aren't ours yet | 4% → 65 | 2% → 30 |
    | New, win-back of lost deals | 610 segment deals lost since 2024 | 10% → 60 | 5% → 30 |
    | **Total** | | **470** (about 460 after churn) | **180** |

  - **Growth after 2027, built source by source:** the partner manager has 14 niche vendors in conversation, averaging about 800 businesses each that aren't ours. We assume 4% of a partner's base converts in its first year and 6% after that. We'll correct both rates with the March read.

    | New paying customers added in the year | 2028 | 2029 | 2030 |
    |---|---|---|---|
    | Partners live at year end | 6 | 12 | 16 |
    | From partners (average live × 800 × rate) | 160 | 395 | 670 |
    | Win-back | 60 | 60 | 60 |
    | Beachhead, from 20% to about 49% paying | 205 | 130 | 60 |
    | Property management (third app kind, from 2028) | 135 | 150 | 100 |
    | Other niche apps | 40 | 40 | 40 |
    | **Added in the year** | **600** | **775** | **930** |
    | **Paying at year end, after 6% churn** | **1,010** | **1,710** | **2,520** |

  - **Team cost, from headcount:**
    - **2027:** $1.5M (6 FTE).
    - **2028:** $1.75M, with a second app-records person from mid-year and the partner manager going full time.
    - **2029:** $1.9M, adding a partner engineer.
    - **2030 onward:** $2.0M.
    - **Collections, on top:** one payments engineer from July 2027 and half a risk analyst for card fraud and chargebacks. That's $0.15M in 2027, $0.4M in 2028, $0.45M in 2029 and $0.5M after. It's a small team because invoices, pay links and card acceptance already exist in our receivables product. The new work is reading invoices out of the app and posting payments back into it.
  - **P&L, base case:** in-year, built monthly. It includes churn at 6% a year, the free trial month, setup costs and the partner's cut. H1 already spent $0.35M.

    | | 2027 | 2028 | 2029 | 2030 | 2031 |
    |---|---|---|---|---|---|
    | Paying customers at year end | 460 | 1,010 | 1,710 | 2,520 | 3,340 |
    | Bill pay profit before team cost | $0.21M | $0.84M | $1.71M | $2.92M | $4.37M |
    | Collections profit (40% turned on within 12 months) | $0 | $0.47M | $1.47M | $2.29M | $3.19M |
    | Team cost, bill pay plus collections | $1.65M | $2.15M | $2.35M | $2.50M | $2.50M |
    | Net | −$1.44M | −$0.84M | +$0.83M | +$2.71M | +$5.06M |
    | **Cumulative cash** | **−$1.79M** | **−$2.63M** | **−$1.80M** | **+$0.91M** | **+$5.97M** |

    Cash bottoms out at about −$2.6M in 2028, profit turns positive in 2029, and it pays back in 2030. By 2032 it makes about $7.4M a year: $3.9M from bill pay and $3.5M from collections. Without collections (our plan until this month), payback was 2031 and 2032 profit was about $3.9M. Collections is about 40% of 2031 profit before team cost (about half after it) and rests on a hand-run test of 4 businesses, so it's the biggest new assumption. That's why it has its own beta and its own stop line.
  - **Sensitivity (cumulative cash, end of 2030):**

    | Case | End of 2030 | Payback |
    |---|---|---|
    | Base | +$0.9M | 2030 |
    | Day-90 lift fades (existing customers add no payment margin from bill pay) | +$0.2M | 2030, just |
    | Partners convert at half the rate. Only 6 of the 14 vendors in the pipeline signing is about the same (the table assumes all 14 sign by 2030) | −$0.9M | 2031 |
    | Collections earns half: 20% turn it on, or half as much money moves through the link | −$1.2M | 2031 |
    | Collections is a year late and opens in Jan 2029 (same team cost. By 2030 the 40% is reached either way, so only 2028–29 profit is lost) | −$0.2M | 2031 |
    | Our own measured downside: 180 customers in 2027 (one prompt round), and beachhead growth after that at about half the base | −$1.5M | 2031 |
    | Collections fails its beta and we stop it in Q1 2028, after spending $0.25M | −$2.1M | 2031, the old plan |
    | Lift fades, partners at half, and collections earns half | −$3.3M | 2032. We'd stay in the beachhead and cut to 2 engineers |

  - **What we risk before we know:** if the setup, retention or long-tail reads fail, we stop by June. A volume miss alone doesn't stop us, because the plan still pays back in 2030 without the lift. It reframes: we drop the lift from the plan and sell on the fee and collections. Total spend at that point is about $1.1M, including H1. Collections spends nothing before July. If its beta fails, it costs $0.25M in total.
  - **Opportunity cost, on the same basis:** OCR v3 was about $0.4M ARR at a 70% margin, about $0.28M a year of profit. On the same $1.5M team, it never covers its own cost and doesn't grow. The Copilot covers its team from 2029.
  - **Magnitude:** a step change for this segment. For the company, it's a new line worth about $7.4M a year in net profit by 2032, mostly from businesses that aren't ours today. It also puts us on both sides of these businesses' cash, inside the software they run on. A rail that asks people to pay or get paid in a separate app can't offer that. It's not transformational in year one, and we don't claim it is.
  - **Compounding:** each app we learn makes the next customer on it cheaper. Setup costs $140 for the first customer on an app and $22 after that. Each partner also makes the next one easier to sign, because the app records, tests and references already exist.
- **Alternatives we looked at:**
  - **Selling our embedded payments to the vendors directly.** We already do that, and it stays the plan for any app with more than about 500 of our customers. The Copilot is for apps too small for a vendor to bother with, which is most of the segment. The two work together: a vendor that does want payments is pitched our embedded offering first.
  - **Doing nothing**, which leaves the 2.3x churn in place.
- **Where the team comes from:** the 3 engineers come from AP inbox OCR v3, which was paused.
- **Go-to-market and cost to win a customer:**
  - **In-product prompt to existing customers** whose onboarding says they run on a niche app. Cost to win: about $40.
  - **Vendor referral:** the partner gets 3 cents per referred payment for as long as the customer stays (about $6 a month for a typical customer), plus 10% of the fee in year one. Cost to win: about $310, including setup. The distribution ERP partner turned its letter of intent into a signed referral agreement on Dec 9. It has 22 referrals in the pipeline and 6 demos booked.
  - **Win-back outbound** by the SMB sales team. Cost to win: about $650.
  - **Payback:** under 2 months for existing customers, and 2–4 months for new ones.
- **AI Value Archetype:** Copilot. It helps people do something that used to need a developer.
- **Vulnerability Scores:** Moat 3.5/5 (shared app records are live for two kinds of app and measured) · Data 4/5 · Platform 3/5 (1 = pain · 5 = strong)
- **Requirement:** Model-agnostic. All AI calls go through OpenRouter (or an equivalent router), never one vendor's API directly, so any model can be swapped in. Proven in a swap drill on Nov 21: 29 hours.
- **Capabilities, have vs. need:**
  - **Already ours:** payment rails and licenses, the vendor network and bank verification, fraud and risk operations, AP APIs, support.
  - **Built in H1 (Oct–Nov):** a working alpha (connect, plan, required tests, owner approval, trial run, monitoring), the eval harness with 360 seeded problems, OpenRouter routing, and shared records for 14 apps.
  - **Still to build, in this order:**
    1. Detecting app changes across many customers at once. It ships Mar 15. The first prompt round goes out after that date, so the 100-customer gate can't be hit first. If it ships after May 1, we drop to 2 prompt rounds, and 2027 falls to about 400 customers. If it's late, the MCP beta moves first.
    2. The MCP tool for AI agents. A 5-customer beta comes after change detection, in Q2, with its own security review and the external-agent rules in M5. General release follows in H2.
    3. Collecting payments. The build starts in July, with one new engineer, only if the June bill pay reads pass and a Q2 spike shows we can post payments back into the 5 most common beachhead apps. Writing back into apps we don't control is the hard part, so it's tested first. Card payments run under our existing receivables card program (PCI scope and card rules already covered), and the business carries ordinary chargebacks, as it does in our receivables product today. The $12 reserve covers fraud losses we can't pass back. Then a beta for 25 customers in October, read in December. It ships after the MCP beta, so it doesn't compete with change detection for the same 3 engineers.
  - **Team:** 3 engineers, 1 PM, half a designer, half a risk analyst, and half of a partner manager on loan from SMB partnerships. The partner manager becomes a full-time role in 2028, because the plan depends on the channel.
  - **Second app-records person:** added once 40 apps have 3 or more customers, expected mid-2028. It's already in the 2028 team cost.
  - **Hard gate:** we don't pass 100 live customers until the app-records specialist is hired and cross-customer change detection is live. The specialist has accepted and starts Feb 2. If that slips, someone moves over from payments ops, and we limit setups to the beachhead's top 20 apps.
  - **What H2 adds:** the app-records specialist (starting Feb 2), and pilot support moves to the SMB support team in January.
  - **Organizational capabilities:** we have payments ops, fraud and data. The new capability is app-record operations. Until it's hired, the PM and one engineer cover it, which is why the MCP tool waits.
- **Dependencies that could block us:** niche apps keeping their APIs and exports open (bill-list upload covers us when they don't), OpenRouter and two model providers (both under no-training, zero-retention terms), and SOC 2 for the Copilot. Before the Type I report in March 2027, prospects get our existing SOC 2 report plus a bridge letter. The Type II observation window starts Jan 2, 2027. Legal has cleared money transmission: funds move on our existing licensed rails.
- **If a model provider goes down without warning:** OpenRouter fails over to the backup in minutes. (The 29-hour drill was a full planned swap, including running the evals.) If both fail, monitoring falls back to rules only and pauses any payment the rules can't clear.
- **Top Risk:** setup on an app nobody has connected before. It finished without our help 3 times out of 5 in the pilot, right at the kill line. If that rate drops as we leave the two beachhead app kinds, support eats the price. Second: niche software vendors adding payments themselves.
- **Confidence:** M (75%)
- **Prototype:** [mecca2.github.io/ai-product-strategy](https://mecca2.github.io/ai-product-strategy/) (clickable demo, built from the spec in [`01-the-bet/prototype.md`](01-the-bet/prototype.md)). The pilot runs on a separate working alpha.
- **Kill Criteria and where we are:**

  | Criterion | Stop or reframe if | Reading (Dec 2026) |
  |---|---|---|
  | Setup | fewer than 60% finish setup without our help | 75% (9 of 12). Pass |
  | Volume | median volume per customer isn't at least 15 points above the matched group at day 90, on at least 20 customers | 21 points at day 60, on the 10 pilot customers who'd reached it. Day-90 read in late January on 22 customers: the 12 pilot businesses, plus the first 10 from the October random prompt, who didn't apply and went live by Oct 31 |
  | Defensive retention | Copilot customers whose app adds its own payments churn faster than the 6% normal rate, tracked against matched non-Copilot customers on the same apps | No case yet. One pilot app's vendor has announced payments for Q2 2027, so that's the first read |
  | Relaxed approval | any loss at a one-person business using the 24-hour self-approval | Tracked separately. 0 so far. One loss pauses the exception |
  | Retention | more than 0.75% of paying customers cancel per month after month 3 (about 9% a year, against the 6% the P&L assumes) | 0 cancellations so far. The February read is too small to decide this (about 12 businesses), so it only stops us at 2% or more. The deciding read is in June, on 100+ customers |
  | Accuracy | tests miss more than 1 in 20 seeded problems, or more than 25% of flags are false alarms. Any missed duplicate, bank change or wrong amount blocks launch | 354 of 360 caught (98.3%), 0 critical misses, 11% false alarms. Pass |
  | Incidents | in the first 50 launches, a vendor is paid twice or money goes to the wrong account because our tests missed it | 0 in 19 launches. Trial runs caught 2 setup mistakes before real money moved |
  | Policy | risk and legal haven't agreed to launches without an engineer within 30 days of pilot kickoff | Signed Nov 20, day 45. **Missed by 15 days.** We paused new launches from day 30 to day 45 rather than reframe. A second miss on any date means stop |
  | Scope | most pilot sign-ups run their business on off-the-shelf software | 3 of 41 sign-ups were on QuickBooks or Xero and were turned away. Pass |
  | Collections (beta, read Dec 2027) | at day 60, less than 20% of invoice dollars come through the link, fewer than 25% of invited customers turn it on, or card losses and chargebacks pass 0.1% of card volume. Between those lines and the plan (33% and 40%), we replan before opening it to everyone, because payback slips to 2031 | Not started. Concierge test on 4 pilot businesses: 41% of invoice dollars through the link, no chargebacks. Too small to call |
  | Long tail | fewer than 60% of first-time-app setups finish without our help (the same bar as Setup), measured over at least 15 | 3 of 5 (60%). **Too few to call.** 15 more by Mar 2027, 5 of them outside the beachhead. Decided in advance: 60%+ means widen rollout; 40–59% means stay in the beachhead and sell only the hosted page elsewhere; under 40% means stop |

- **Evidence so far:**
  - **Market sizing** from our own customer data (Oct 2026). 27% of SMB AP customers run on niche or custom software, and they're 34% of payment volume.
  - **[Usability test](01-the-bet/usability-test.md), two rounds with 15 people.** In round 1, 7 of 10 finished on their own. We fixed the custom-field and app-change steps, and in round 2, 4 of 5 new people finished.
  - **14 interviews.** 10 called leaving their software to pay a weekly problem, and 8 would switch. The median time lost was 2.5 hours a week.
  - **12-business pilot** since Oct 6, with 19 live setups, about 6,050 real payments and $4.6M moved.
  - **How the volume comparison works:** the matched group was picked before launch. It's 40 customers matched on industry, size, payments per month and their 6-month volume trend. Pilot businesses applied, so they may be keener than average. The day-90 read tests whether the lift is only novelty.
  - **What's still unproven, with dates:**
    - Retention. A February early read stops us only if churn is above 2% a month. The real read is in June: 0.75% or less. In between, any read on too few customers to call counts as "extend the read," not a pass.
    - Whether the lift holds at day 90 (late Jan, 22 customers). Pass is 15 points above the matched group. Below that, payback still lands in 2030, but only just (see the sensitivity table), so a miss here reframes the pitch rather than stopping the bet.
    - Unaided setup on 15 more first-time apps. The 5 outside the beachhead run in Jan–Feb, so the riskiest part reads first. The rest by March.
    - Whether vendor referrals convert at 4% (first read Mar).
    - Whether Copilot customers stay when their vendor adds payments (first read after Q2 2027).
    - Whether collections holds up beyond a hand-run test of 4 businesses (beta read Dec 2027). It's about 40% of 2031 profit, so it has its own gate.
- **Our own weakest spots:**
  - **The economics.** The bet needs about $2.6M before it turns and pays back in 2030. Payback now leans on two things with thin data: the partner channel (no conversion data yet) and collections (one hand-run test of 4 businesses). If either comes in at half, payback slips to 2031. If both do and the lift fades, it slips to 2032.
- **What in the P&L is measured, and what's assumed:**
  - **Measured:** fee, cost to serve, payment revenue per customer, net margin, the 21-point lift (n=10, day 60), the per-prompt funnel (random slice), setup cost, invoice volume per pilot business, and our receivables margin by rail (finance).
  - **Partly measured:** support hours (small samples), the 4% partner conversion (first read in March), and the share of invoice dollars paid by link and by card (concierge test, n=4).
  - **Assumed:** 40% of customers turning on collections, 6% partner conversion after year one, decay across prompt rounds, the 12 and 16 partners, property management at 15%, and the 1-in-500 incident rate.
  - **The Moat beyond the two beachhead kinds of app.** Vendors could still build payments once they see their customers want them.
- **Hard questions, and where we stand:**
  - **"How much cash before it turns, and when does it pay back?"** About $2.6M at the low point (2028), paid back in 2030. Without collections, it's 2031. $1.1M is at risk before the first three reads.
  - **"Why plan collections before bill pay is proven?"** We don't build it before then: the build starts only if the June reads pass. It's in the plan because the invoices sit in the same apps, so the app records do most of the work, and because it's where most of the money is.
  - **"What does a new customer cost?"** $40–$650 depending on channel. Payback is 2–4 months for a customer on a known app, and about 5 months for the first customer on a new app, counting the free month.
  - **"If an agent becomes the interface, why you?"** See M2.
  - **"Will they stay?"** We don't know yet. February.
  - **"What if setup on new apps needs help half the time?"** Then we stop at the two beachhead kinds, sell only the hosted page elsewhere, and 2027 barely changes, because the hosted page keeps selling. But property management (385 customers by 2030) drops out, and payback moves to 2031. The 15-setup read in March decides it.

→ Details: [`01-the-bet/`](01-the-bet/)

---

## The Moat (M2)

**Why this won't get copied in 6 months.**

- **Data Flywheel Score:** 13/20 (Correction 4 · Preference 3 · Domain Context 3 · Network 3). Up from 12. Network was 4 on paper. We scored it 3 until we see more than one real event.
  - **Measured in the pilot:** Correction, Domain Context and Network.
  - **Network's first evidence:** in November, a fake bank-change email went to a vendor that 3 pilot customers pay. One customer's hold flagged it, and the other two were held automatically before their Friday run. It's one event, but it's the loop working.
- **Weakest Loop:** Domain Context (3/5). It was 2 and "broken." Shared app records went live in October.
  - **Second customer on an app we know:** 68% of setup answers come prefilled (target 70%).
  - **First customer on an unseen app of a kind we know:** 41% (target 40%).
  - **App of a kind we don't know:** close to zero, which is why everything outside the two beachhead kinds gets the hosted page and bill-list upload instead.
- **Fix in progress:** one shared record per app, patterns learned by kind of app, and problems filed by type. Next: when an app changes for one customer, check everyone else on it before their next run (H2, PAC-31).
- **How we'll know the moat is real (tracked monthly):**
  - **Prefill rate on known apps:** 68% now, 80% by June.
  - **Setup cost on known apps:** $22 now, against $140 for a first-time app.
  - **Unaided setup on first-time apps:** 60% now, 70% by June.
  - **Vendor letters of intent turned into signed referral agreements:** 1 of 2 now, 4 signed by June.
  - **Network catches:** cross-customer holds per 1,000 payments, and the losses they prevented, by month. 1 so far.
  - **Cost to rebuild an app record:** what it would take a competitor, counted as months of change history and live payment outcomes per app. 2.5 months average now.
- **Could a platform ship this in 12 months?** The reading part, yes. We tried ChatGPT's agent and Microsoft Copilot on the demo app. Both read the bills fine. Neither could move money without a payment provider underneath, and neither had owner limits, a trial run or bank-change holds. 4 of 14 interviewees had already asked ChatGPT to "pay these bills" and stopped at the bank login. So we plan to be the rails they call: an MCP tool, in H2, that lets any agent set up and run payments through our checks.
  - **If an agent becomes the screen, why stay with us and not any rail it can call?**
    - The customer's verified vendor bank details, approval rules, limits, payment history and loss coverage live in their account with us, not in the agent.
    - An agent switching rails would have to re-verify every vendor and rebuild every approval, and lose the bank-change holds that come from our network.
    - The MCP tool only works inside a customer's own account and limits. That makes us the system of record for payments, not just a pipe.
    - **Not built yet:** an internal prototype works against the alpha. A limited beta (setup and monitoring only, inside existing limits) goes to 5 customers in Q2, so we have evidence inside the agent threat window. General release waits for change detection.
    - **What agents pay:** the same per-setup fee. The fee pays for monitoring, the tests and the loss coverage, not for someone's setup time, so it doesn't matter who or what does the setup.
- **Top Encroachment Threats (estimates, checked against data where we could; they overlap, so they don't add up):**
  - **Niche software vendors adding their own payments:** ~30% of value. 11 of the 40 most common apps in the segment already offer payments, covering 22% of segment customers. We don't target those apps.
  - **AI agents that can work inside any app:** ~25%, 6–12 months. Another rail (Stripe, Ramp, Melio) could offer agents the same thing. Our edge is with existing customers, whose vendors, limits and history are already with us.
  - **Integration tools and local IT contractors:** ~20%, now.
  - **Ramp and Melio:** ~10%. They ask people to pay in their own app.
- **Turning vendors into a channel:** two niche vendors (one distribution ERP with about 1,300 customers, one job-costing app with about 800) signed letters of intent to recommend the Copilot instead of building payments. The ERP vendor signed a referral agreement on Dec 9, and the job-costing vendor's is with their lawyer, due in January.
  - **Why a vendor takes this over building payments:** an embedded payments provider would give a 300-customer vendor a bigger share. But the vendor still has to build the screens, sign up every customer for payments, and handle fraud and support. With us, the vendor gets a lasting cut of every payment for no build, and keeps its engineers on its own product.
  - **If a vendor adds payments anyway:** we pitch our own embedded payments first. 2 of the 11 segment apps that already offer payments run on our rails, so if a vendor builds, we still have a good chance of keeping the volume.
  - **The agreements:** a 24-month right of first refusal on payments in the signed one, and 36 months in the job-costing draft. From now on, the term renews automatically while referrals keep coming. For a vendor with 300 customers, building payments, licensing and fraud handling isn't worth it.
  - **Channel concentration:** no single partner may bring more than 25% of new customers after 2028.
- **Switching costs (some already ours from AP, some new with the Copilot):**
  - **New with the Copilot:** the app setup, its tests and the app's change history.
  - **Already ours from AP:** once live, the customer's owner limits, approval rules, payment history and verified vendor bank details sit with us. Pilot customers verified a median of 46 vendors' bank details. Redoing that somewhere else takes days, and redoing the setup means leaving the software they work in again.
- **New with collections (from 2028):** the customer's own customers pay through links tied to their account with us. A business doesn't move where its customers send money without a good reason. Every payer who pays by link also becomes a known payer in our network, which feeds the same bank-change and fraud checks.
- **Why 14 app records aren't easy to copy:** an integrations team could rebuild the field maps in a few weeks. What it can't rebuild is each app's change history and payment outcomes: which fields broke, when, and what that did to real payments. That only comes from live customers, and it grows every week.
- **Workflow depth:** deep. Payments run inside the screen the user works in all day, on the business's own approval rules. It's not a button bolted on beside it.
- **Encroachment Defense:** our payment network, a shared record for each app, knowing what breaks when apps change, and vendor partnerships. Easy setup helps us win customers, but it can be copied, so we don't count it.
- **Vendor Portability:** Proven. All calls go through OpenRouter. The eval harness runs nightly on two models, and the Nov 21 drill moved all test traffic to the backup in 29 hours. The backup caught 96.9% of seeded problems with zero critical misses, so it's cleared for live traffic.

→ Details: [`02-the-moat/`](02-the-moat/)

---

## The Margin (M3)

**Will this make money or bleed it?**

- **Pricing Model:** Free for 30 days, then a flat $99 a month per live setup, plus what we already earn on payments. Paying more bills never raises the fee.
  - **Why flat per setup:** the fee pays for monitoring and changes, which cost about the same whatever the volume. Payment revenue already grows with volume, so the fee shouldn't.
  - **Small customers:** both pilot refusals made fewer than 50 payments a month. From H2, businesses under 50 payments a month pay $49. It comes with self-serve help only (chat and guides, no phone), which cuts the cost to about $28 and leaves $21 of profit. Fewer than 1 in 5 segment customers are that small.
  - **What a live setup means:** one connected app per business. More workflows on the same app (such as a second payment schedule) are included. A second app is a second setup.
  - **Card fees on collections:** the business chooses whether the payer pays a card surcharge, where the law allows it. In the concierge test, 3 of 4 passed it on, and the 38% card share was measured that way. The beta runs on 25 customers picked at random from live customers, not the pilot.
  - **Collections is included in the same fee.** We earn on the money moved, not from a second fee. In the concierge test, 2 of the 4 said they'd hesitate at another $49 a month, and the plan needs 40% to turn it on.
- **Willingness to pay:** 7 of the 10 pilot businesses that reached the price paid $99 (pass mark: 5). One asked for $49. Two said no, and they were the two lowest-volume customers.
  - **Survey:** a price-sensitivity survey of 60 segment customers put the acceptable range at $59–$129.
  - **Interviews:** a median 2.5 hours a week lost leaving the software to pay. At $30 an hour that's about $325 a month, so $99 is an easy yes for most.
- **Cost per live setup (measured, Nov):** $41 a month. Gross margin on the fee is 59% ($58 on $99).
  - **What makes up the $41:** AI $5.20, monitoring and hosting $3.80, support $18, app-record upkeep $9, and a $5 loss reserve.
  - **Support at $30 an hour:** that's the fully loaded cost of our SMB support tier, from finance. Payment problems go up to payments ops, and that cost is already in our payments P&L.
  - **The loss reserve:** it scales with payment dollars: 0.3 basis points, about $5 a month for a typical customer, more for a heavy one. At our launch-limit target of fewer than 1 bad launch in 500, and an average covered loss of $3,000, the expected cost is about $0.50 per setup per month. We hold $5, ten times that, until we have a real incident rate. The $0.50 assumes a launch stays live about 12 months. It also covers misses during monitoring after an app changes, not only at launch.
  - **One-time setup cost:** $140 for the first customer on an app, and $22 on an app we know.
  - **First month, counting the free trial:**
    - **First customer on a new app:** costs about $77 to serve (at 1.8 hours of support) plus $140 of setup, with no fee coming in. Payback is about 5 months.
    - **Customer on a known app:** costs about $63 in month 1. Payback is under 2 months.
    - **What changes:** from H2, a first customer on a new app pays from go-live, with no free month, because they get the most help.
- **Payment revenue (finance, Nov):** the larger stream.
  - **Today:** about $0.96 per payment, blended across ACH, check, card and instant, for this segment. Pilot customers make about 210 payments a month, which is around $200 of payment revenue each.
  - **With the Copilot:** we count only the 21 points of lift over the matched group, which is about $42 a month of revenue. After rail, interchange and check costs, our net margin is about 55%, so that's about $23 of profit.
  - **Total:** about $81 a month more profit per existing customer ($58 from the fee + $23 from payments), and about $168 for a new customer.
  - **Collections, from 2028:** about $230 a month per customer who turns it on, after $26 to serve it. That's 33% of a $185K invoice month through the link, at a 0.42% net margin (see M1).
- **Break-even:** about 2.5 hours of support per customer per month uses up the whole fee profit. Pilot support was 1.8 hours in month 1 and 0.6 hours in month 2.
- **Stress Tests (fee only, measured costs):**
  - **3x inference costs:** the fee still makes $48. AI is only $5 of the $41.
  - **One customer makes 10x the payments:** AI, monitoring and the loss reserve all scale with payments, so cost rises to about $167 (about $140 once batch checks kick in above 2,000 payments a month) and the fee loses $40–$68. Counting only the extra margin the Copilot adds (21% of about $2,000 at 55%, about $230), that customer is still about $165–$190 a month ahead. Above 2,000 payments a month, monitoring switches to batch checks, which halves its cost.
  - **One support hour every week:** -$54. That's the real risk.
  - **Card share of collections falls from 38% to 15%:** the blended margin drops to about 0.26%, and collections earns about $130 per customer instead of $230. Still positive.
  - **Support triggers by group:** first-month customers over 2.5 hours on average, or customers from month 3 on over 1 hour. Either one stops new sign-ups in that group until the step causing it is fixed. Fee margin is tracked monthly by group: first-on-app vs. known app, beachhead vs. elsewhere, and $49 vs. $99.
- **Cascading Strategy (measured):** small model for monitoring (74%) · mid-tier for chat and setup help (21%) · frontier only for plans, first reads of unfamiliar apps and app changes (5%). Blended cost is $0.029 per request, down from the $0.084 estimate, because the Copilot no longer writes code.

→ Details: [`03-the-margin/`](03-the-margin/)

---

## The Contract (M4)

**Why users will trust a probabilistic system.**

- **Reliability promise to customers:**
  - Our tests catch at least 95% of known payment problems, and we allow zero misses on duplicates, bank changes and wrong amounts. If our weekly tests drop below that, we stop new launches.
  - Nothing goes live until every required test passes and the owner approves.
  - If a required test misses a problem and it costs you money, we cover it up to your per-payment limit: $10,000 at Level 1 and $25,000 from Level 2. The most we pay any customer is $50,000 a year.
  - **For collections:** the pay link always shows the amount on the invoice in your app, and every payment posts back to the right invoice. If we post one wrong and it costs you money, we cover it on the same terms.
  - Chat answers in under 2 seconds, a full test run takes under 60 seconds, and monitoring is up 99.9% of the time. If monitoring misses 99.9% in a month, that month is free.
- **Reliability Target:** 95% of seeded problems caught, with zero missed duplicates, bank changes or wrong amounts. If it falls below 95% or misses one of those, new launches pause automatically. That's the same line we promise customers.
  - **Today:** 98.1% on the expanded set (471 of 480) and 98.3% on the original 360, zero critical misses, 11% false alarms, p95 chat 1.4s, p95 test run 38s.
- **Golden Dataset:** 28 rows, 9 of them adversarial, reviewed by our payments ops lead. It grows to 100+ rows by March from real pilot incidents and support tickets. The red team runs every quarter.
  - **What's in it:** the original 10, the 15 proposed rows (now adopted), and 3 rows from the red team. At least half of the next 72 rows must come from real pilot incidents and support tickets, not made-up cases.
  - **Three scores:** seeded accuracy by count, seeded accuracy weighted by dollar amount (98.6%), and accuracy on real outcomes, all reported separately.
  - **Before passing 100 customers,** the golden set must reach 100 rows, at least 50 of them from real incidents.
  - **Before the collections beta,** it adds 20 collections rows: wrong invoice match, partial payments, a payer paying twice, and changed remit-to details on an invoice.
  - **Owner review quality:** we track time on the approval screen, rejections and edits. The median owner spent 4 minutes, and 2 of 19 launches were sent back with changes. Real so far: 2 setup mistakes caught at trial run, and 5 minor problems found after launch, none of which moved money wrongly.
  - **Also run every night:** 360 seeded problems, 60 for each of 6 problem types. The red team found two problems (look-alike vendors, split payments) that our seeded set didn't, so 98.3% measures the problems we thought of. We added 120 seeded problems for those two types (480 in total). The fraud team wrote them, not the engineers who made the fix, and 40 are held back so they're never used to tune anything.
- **Confidence UX:** three tiers, and it never presents a guess as fact. The score comes from things we can check (tests passing, how often the same setting was right on the same app), not from the model's own confidence.
  - **Confident (>95%):** shows the test that proves it, with a "Turn it on" button. It's right 97% of the time, so about 1 in 33 is wrong. That's acceptable only because the tests and the owner's approval sit behind it.
  - **Uncertain (50–95%):** asks one question the user can answer about a real bill.
  - **Not confident (<50%):** stops, says so plainly and tells the user and owner.
- **Calibration:** checked against 312 real outcomes, for every tier. Above 95%: right 97% of the time. 50–95%: right 81%, which is why those ask first. Below 50%: right 38%, which is why those stop.
- **Hallucination:** 0 in 640 checked outputs, which supports a rate under 0.5%.
- **HITL Architecture:** the owner approves every launch, and never the person who set it up.
  - **The one exception, one-person businesses** (about 9% of the segment): the owner can approve their own setup after a 24-hour wait. The trial run is required, and limits are half the normal level until 10 clean runs. Their misses and incidents are reported separately, and one loss pauses the exception.
  - **Everyone else:** the user answers questions, and our support team helps when live money is affected. No engineer reviews launches. The risk team checks launches afterward.
- **Failure Mode Coverage:**
  - **Adversarial rows:** instructions hidden in payment data, requests to skip a check, unconfirmed bank changes, self-approval, fake "payment cleared" messages and attempts to pass a failed test.
  - **Red team (Nov 10, fraud team plus course partner):** found 3 gaps, all now required tests:
    1. Duplicate vendors with look-alike names ("Acme Supp1y")
    2. A large bill split into payments just under the owner's limit
    3. A bank change typed straight into the app's own vendor record rather than arriving by email

    The first two were missed before the fix.

→ Details: [`04-the-contract/`](04-the-contract/)

---

## The Guardrails (M5)

**What breaks when this scales, and what compounds.**

- **Compounding System:** 3 loops mapped. All 3 are live for the two beachhead kinds of app, and 2 are already measured compounding.
  - **Launch Learning:** 5 problems found after launch became required tests within a day.
  - **App Knowledge:** went from broken to working, with 68% of answers prefilled on a known app.
  - **Network Intelligence:** live, with one real catch so far (Nov). Scored 3 until there are more.
- **Launching without engineers:** ready-made parts, required tests, owner approval, then a trial run of 2 small bills. Limits rise only after clean launches (50, then 500) and drop back after one serious mistake.
- **Launch policy:** signed Nov 20 by product, risk and legal.
  - **Conditions:** a $10,000 per-payment cap until an app reaches 50 clean launches, and $25,000 after that. Our cover always matches the cap, so a customer can never be left short on a single payment. There's also a $500,000 a year internal loss budget across all customers, signed off by risk. If it's used up, new launches stop until risk reviews, and we still honor every customer's cover.
  - **Accountable owners:** the Copilot PM, the head of risk, and payments ops.
- **Model and prompt changes:** a change goes live only after it passes the full golden set and all seeded problems on our harness.
  - **Canary:** it then gets 10% of traffic for 48 hours. During that time, our harness replays the seeded problems through it every 2 hours, because real payment outcomes arrive too late to judge a canary. We also compare live signals against the old version: false-alarm rate, pause rate and how often users change a suggestion.
  - **Rollback:** if accuracy drops below 95%, any live signal moves more than 25%, or there's any critical miss, our routing config sends traffic back to the last good version. OpenRouter only does the switching.
  - **Owners:** the Copilot PM approves, and risk signs off.
- **Governance Posture:** the AI never approves its own work or decides whether a test passed.
  - **Controls:** all 9 are verified with evidence: no bank numbers sent to a model, no training on customer data, zero-retention terms, rules decide pass/fail, secrets in a vault, no self-approval (except a one-person business after a 24-hour wait, with a required trial run and half limits), every payment action logged, the widget only loads on domains the customer allows (shipped Dec 15), and a DPIA on file (signed Dec 12).
  - **What we got wrong on timing:** both of the last two should have been done before the pilot. During the pilot, we ran it under a pre-pilot privacy review, with no bank data sent to models.
- **Autonomy Boundaries:**
  - **Automatic:** plan, suggest settings, run tests, pause payments
  - **Owner approval:** launch, or change who gets paid, how much or when
  - **Never automatic:** change bank details, raise its own limits, override a failed test
- **External AI agents (before the MCP beta):**
  - **Identity and limits:** each agent signs in with its own key, tied to one customer's account. Each gets its own limits, set by the owner and never higher than the owner's.
  - **Audit and revocation:** every agent action is logged with the agent's name, and the owner can turn off any agent in one click.
  - **Same rules as ours:** agents follow the same autonomy rules as our own agents, so they can never approve a launch or change bank details.
  - **Red team first:** before the beta, the red team attacks the MCP tool, covering prompt injection through another agent and stolen keys.
  - **Beta success:** agent-started setups pass the same required tests at the same rate as setups people do.
- **New surfaces:** no new surface (MCP, collecting payments) touches live data until its DPIA, security review and controls are done. Two controls and the policy date slipped in the pilot. The fix is this rule, plus one owner: the head of risk owns a readiness checklist, and it's reported to the board before each new surface or customer gate (100, 250, 500).
- **Escalation Triggers:** confidence under 50%, a required test that won't pass, bank details changed in the last 7 days, instruction-like text in payment data, a request to skip a check, returns above 2x the 7-day average, an app change, or a user asking for a person
- **How corrections feed back:**
  - **Missed problems:** every missed problem becomes a required test within one business day.
  - **User answers:** go into the app's shared record.
  - **Changed suggestions:** when users keep changing the same suggested setting, that becomes a clearer question.
  - **Support tickets:** now tagged to the setup step that caused them, which is how the custom-field step got fixed between test rounds.
- **Audit Cadence:**
  - **Continuous:** payment problems and app changes
  - **Weekly:** tests and unaided setup
  - **Monthly:** launch samples, drift and level changes
  - **Quarterly:** access logs, data handling and limits
- **Shadow AI Audit (user-side):** repeated with 14 SMB staff in October.
  - **What we found:** 11 workarounds. The loudest:
    - 6 of 14 use ChatGPT to read invoices or vendor emails
    - 5 of 14 move bills with Zapier, Make or spreadsheet macros, paying about $60–$120 a month. That's direct evidence they already pay for this job.
    - 4 of 14 tried to get ChatGPT to pay bills and stopped at the bank login
  - **Signals:** workflow (people stitch tools together to avoid switching systems) and trust (they want AI to do it, but not to hold the money).
  - **Decisions:** build bill-list upload and bank-change warnings (both shipped in the alpha), and partner with agents through the MCP tool.
- **Agent Boundaries:**
  - **Setup:** plans and chooses ready-made parts; can't write code or move real money
  - **Test:** runs and adds tests; can't mark one as passed or remove one
  - **Launch:** prepares the summary and trial run; can't approve a launch
  - **Monitoring:** watches and pauses; can't restart payments until tests pass
- **Regulatory Exposure:**
  - **Cleared:** money transmission (memo on file: no new license needed), the EU AI Act (limited risk: it's clear users are talking to AI), GDPR and CCPA (DPIA signed Dec 12), and NACHA (risk reviewed the Copilot's ACH files, which run under our existing program).
  - **In progress:** SOC 2 Type I for the Copilot by March 2027. Until then, prospects get our existing SOC 2 report plus a bridge letter.
- **What breaks at 10x:**

  | What breaks | Why | Response | Trigger |
  |---|---|---|---|
  | Support | it grows with new apps, not new customers | stop adding customers in that group and fix the step causing it | first-month customers over 2.5 hours, or month-3+ customers over 1 hour |
  | App-record upkeep | thousands of apps change without notice | move customers to the hosted page and bill-list upload, and track their retention. The app-records team (2 people from mid-2028) owns the top 50 apps | an app with fewer than 10 customers has more than 2 breaking changes in a quarter |
  | Partner concentration | one vendor ends the agreement or builds payments | right of first refusal, no partner above 25% of new customers, and the hosted page keeps their customers paying through us | a partner's referrals drop by half in a quarter |
  | Trust and fraud | more volume draws fraud aimed at us: fake bank changes, split payments and look-alike vendors | the fraud team reviews Copilot patterns weekly until volume justifies monthly. New patterns become seeded problems and required tests. Limits for an app drop back to Level 1 on any fraud loss | fraud attempts per 1,000 payments double, or any loss |
  | Quality | thousands of app records, each changing without notice | the canary, nightly evals and per-app pauses. Accuracy is reported by app kind, so one bad app can't hide in the average | any app kind below 95% |
  | Collections card fraud | stolen cards paying invoices, then chargebacks we eat | per-payer card limits, extra card verification above $2,500, and our existing receivables fraud rules. Card turns off for a customer after 2 chargebacks in a month | card losses and chargebacks above 0.1% of card volume in a month |
  | Cost and latency | not a risk at 10x: AI is $5 of the $41 cost, and monitoring runs on the small model | none needed | p95 chat over 2s |

→ Details: [`05-the-guardrails/`](05-the-guardrails/)

---

## The Pitch (M6)

**How you get this funded, shipped, and adopted.**

- **Horizon 1 (Oct–Dec 2026, done):** market sizing, two usability test rounds, 14 interviews, signed launch policy, eval harness with 360 seeded problems, 12-business bill pay pilot on two beachhead app kinds
- **Horizon 2 (Jan–Jun 2027):** paid launch in the two beachhead kinds, shared records for 25 apps, warn every customer on an app when it changes, MCP tool for AI agents, two vendor partnerships live, first retention read
- **Horizon 3 (Jul–Dec 2027):** collecting payments (25-customer beta from October, open to all live customers in January 2028), network-wide bank change alerts, a guarantee tier, a third kind of app
- **Board Narrative:** Payments belong inside the software a business runs on. For niche and custom software, nobody can build that one app at a time, so the Copilot lets the business embed payments itself. The pilot says it works: volume up 24%, 7 of 10 paying, and no bad payments.
- **Ask:** fund the team through H2 (Jan–Jun 2027), about $750K fully loaded, including the app-records hire, to take bill pay to paid launch in the two beachhead app kinds. Funding past June depends on the January, February and March reads
- **What gets paused:** AP inbox OCR v3
- **Key Strategic Change:** From helping developers write payment code to letting non-technical SMB staff embed payments in the niche and custom software they run their business on

→ Details: [`06-the-pitch/`](06-the-pitch/)
