- **Leader:** payments embedded in the niche or custom software an SMB runs its business on, set up by a non-technical employee
- **Filler:** launch summary. What was tested, which protections are on, the limits and how to stop it. Useful for the owner, an accountant or an auditor.
- **Killer:** always-on monitoring and guided changes. Payments keep working as the business's industry or custom app changes, with nobody warning us first.

# Cost Curve & Pricing Strategy

## How We Make Money

1. **Payment revenue:** we earn on payments moved, as we do today. The Copilot should bring in volume we can't reach now: payments from businesses that run on niche or custom software and pay some other way today, because payments aren't part of where they work. **This is the larger opportunity.** Finance's November numbers for this segment: about $0.96 per payment, blended across ACH, check, card and instant. Pilot customers make about 210 payments a month, so roughly $200 a month each today.
2. **Monthly fee:** $99 per live setup, for monitoring and changes.

A flat price matters. Charging more as customers pay more bills would discourage the volume we want.

## Cost Model

Measured in the pilot, November. The old version was carried over from when the Copilot wrote code.

| Feature | Complexity | Model tier | Cost/req | Volume % | Weighted |
|---------|------------|------------|----------|----------|----------|
| Monitoring and app-change checks | Simple | Small | $0.002 | 74% | $0.0015 |
| Chat, setup help, test explanations, launch summary | Medium | Mid | $0.040 | 21% | $0.0084 |
| Planning, first read of an unfamiliar app, working out app changes | Complex | Frontier | $0.380 | 5% | $0.019 |
| **Blended** | | | | 100% | **$0.029** |

Was $0.084. The frontier share fell from 15% to 5% because there's no code to write, and an app with a shared record barely needs the frontier model. A live setup makes about 180 requests a month, so AI is about $5.20 per setup per month.

## Cascading Strategy

**Triage model:** Haiku-class
**Frontier model:** Fable 5.2
**Routing rule:** Small for monitoring, Mid for chat and setup help, Frontier only for plans, first reads of an app nobody has connected, and app changes.
**Measured cascade ratio:** 74% / 21% / 5%

## Pricing Model

**Strategy:** Penetrate. Get payments running inside as many long-tail apps as possible, because every app we learn makes the next customer on it cheaper.
**Unit:** A live setup per month
**Current pricing:** API access is free; we earn on payments moved
**AI pricing (tested in the pilot):** Free for 30 days, then $99 a month flat per live setup. Includes monitoring and changes. Normal payment fees still apply.
**Model:** subscription plus payment revenue

**What the customer has to believe:** at $30 an hour, $99 pays for itself if it saves about 3.3 hours a month. Interviewees lost a median 2.5 hours a week (about 11 a month) leaving their software to pay and then recording it.

**Willingness to pay:**
- Pilot: 7 of 10 businesses that reached day 30 paid $99. One asked for $49. Two said no, and they were the two smallest by payment count.
- Survey of 60 segment customers (price sensitivity, Nov): acceptable range $59–$129, sweet spot around $89–$99.
- Usability test: 8 of 15 said yes straight away. Treated as a hint only.

**What would change this price:** customers won't pay $99, or payment revenue is high enough that charging at all slows growth. We'll test a $49 tier for businesses under 50 payments a month in H2.

## What Each Setup Costs Us

**$41 a month per live setup**, measured in November. It replaces the $50 placeholder.

| Cost | Per live setup per month | Notes |
|------|--------------------------|-------|
| AI | $5.20 | About 180 requests at $0.029 |
| Monitoring and hosting | $3.80 | |
| Customer support | $18.00 | 0.6 hours in month 2 at $30. Month 1 was 1.8 hours, mostly first-time apps |
| Keeping app records current | $9.00 | 14 apps. Most of the cost is the first customer on each app |
| Loss reserve | $5.00 | Covers the $10,000 cap when a required test misses. No claims yet |
| **Total** | **$41.00** | |

**One-time setup cost:** about $140 for the first customer on an app (frontier reads plus support), and about $22 on an app we already know. Setups that never go live: 1 of 13 in the pilot.

## Stress Tests

Per live setup per month, on the $99 fee alone. Payment revenue isn't included.

> AI and monitoring ($9) grow with payments. Support, app records and the reserve mostly don't.

| Scenario | Cost | Profit from the fee | Response |
|----------|------|---------------------|----------|
| Baseline | $41 | $58 (59%) | |
| Inference costs 3x | $51 | $48 (48%) | None needed. AI is a small part of cost |
| Model provider raises prices 50% | $44 | $55 (56%) | Absorb, or reroute through OpenRouter |
| One customer makes 10x the payments | $122 | -$23 | Their payment revenue is about $2,000 a month |
| Support doubles to 1.2 hours | $59 | $40 (40%) | Fix whatever caused the calls |
| One support hour every week | $153 | -$54 | The price doesn't work. Stop adding customers until setup is simpler |

**What this shows:**
- **Inference cost isn't the risk.** Even 3x leaves a 48% margin.
- **Heavy users are fine** as long as we earn more than about 1 cent per payment. We earn about 96 cents in revenue, or about 53 cents net.
- **Support is the real threat.** About 2.5 hours a month uses up the whole $58. Month 1 on a first-time app came close (1.8 hours), so the trigger is to stop adding customers if the monthly average goes over 1 hour.

## Board One-Pager

Per pilot customer per month.

| | Today | With the Copilot |
|---|---|---|
| Monthly fee | $0 | $99 |
| Cost to serve | $0 | $41 |
| Profit from the fee | $0 | $58, about 59% |
| Payments per month | about 210 | about 254 (+21 points over the matched group) |
| Revenue per payment | about $0.96 | about $0.96 |
| Payment revenue | about $200 | about $242 |
| Net payment margin (about 55%) | about $110 | about $133 |
| **Extra profit per customer** | | **about $81** ($58 + $23) |

**At scale:** about 470 paying customers by end of 2027, from an adoption funnel measured on a random slice. Growth after that comes mostly through vendor partners. Built monthly from source-by-source drivers, with churn and the free month, bill pay alone bottoms out at about −$2.7M in 2029 and pays back in 2031. Adding collections from January 2028 (about $230 a month for each customer who turns it on, 40% of customers, one engineer and half a risk analyst) moves the low point to about −$2.6M in 2028 and payback to 2030. The funnel, the P&L and the downside case are in the README under Business impact. A new customer is worth about $168 a month in profit, because all their payments are new to us.

**60-second script:** "Lots of small businesses run on industry software or an app built just for them, and as AI makes building apps easy, we expect many more to build their own. Payments aren't part of it, so they leave their work to pay, and nobody is going to add payments to each of those apps one by one. With the Copilot, the office manager embeds payments in that software in plain English. We make money twice. They send more payments through us, and they pay $99 a month to keep it running as their software changes. In our pilot, volume went up 24%, 7 of 10 paid the fee, and 9 of 12 set it up without calling us. The thing we watch is support on brand-new apps, because that's what would eat the margin."
