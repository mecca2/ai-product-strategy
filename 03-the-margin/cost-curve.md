- **Leader:** payments embedded in the niche or custom software an SMB runs its business on, set up by a non-technical employee
- **Filler:** launch summary. What was tested, which protections are on, the limits and how to stop it. Useful for the owner, an accountant or an auditor.
- **Killer:** always-on monitoring and guided changes. Payments keep working as the business's industry or custom app changes, with nobody warning us first.

# Cost Curve & Pricing Strategy

## How We Make Money

1. **Payment revenue:** we earn on payments moved, as we do today. The Copilot should bring in volume we can't reach now: payments from businesses that run on niche or custom software and pay some other way today, because payments aren't part of where they work. **This is the larger opportunity, and our own numbers are still needed.**
2. **Monthly fee:** $99 per live setup, for monitoring and changes.

A flat price matters. Charging more as customers pay more bills would discourage the volume we want.

## Cost Model

| Feature | Complexity | Model tier | Cost/req | Volume % | Weighted |
|---------|------------|------------|----------|----------|----------|
| Monitoring and app-change checks | Simple | Small | $0.003 | 65% | $0.002 |
| Chat, setup help, test explanations, launch summary | Medium | Mid | $0.050 | 20% | $0.010 |
| Planning, reading an unfamiliar app, and working out app changes | Complex | Frontier | $0.480 | 15% | $0.072 |
| **Blended** | | | | 100% | **$0.084** |

> These rates and shares come from the first version, when the Copilot wrote code. Setting up ready-made parts should need the frontier model less often. Measure it in the pilot.

## Cascading Strategy

**Triage model:** Haiku-class
**Frontier model:** Fable 5.2
**Routing rule:** Small for monitoring, Mid for chat and setup help, Frontier only for plans, first reads of an app nobody has connected, and app changes. An app with a shared record should need the frontier model less.
**Expected cascade ratio:** 65% / 20% / 15% (to be measured)

## Pricing Model

**Strategy:** Penetrate. Get payments running inside as many long-tail apps as possible, because every app we learn makes the next customer on it cheaper.
**Unit:** A live setup per month
**Current pricing:** API access is free; we earn on payments moved
**Proposed AI pricing (to be tested):** Free to set up, then $99 a month flat per live setup. Includes monitoring and changes. Normal payment fees still apply.
**Model:** subscription plus payment revenue

**What the customer has to believe:** at $30 an hour, $99 pays for itself if it saves about 3.3 hours a month. Check that against real time spent before using it in a pitch.

**What would change this price:** customers won't pay $99, or payment revenue is high enough that charging at all slows growth. Test $99 against free with payments.

## What Each Setup Costs Us

We're using **$50 a month as a placeholder**. It's carried over from the first version and needs to be rebuilt.

| Cost | Direction after the change | Input needed |
|------|----------------------------|--------------|
| AI for setup | Down: no code to write. Higher for an app nobody has connected | Cost per setup, split by new app vs. app with a shared record |
| Engineer review of launches | Gone | |
| Customer support | **Up:** users aren't technical | Minutes per customer per month |
| Keeping app records current | **Up, and the biggest unknown:** thousands of apps, few customers each, so upkeep can't be spread across many customers per app | Cost per app per month, and customers per app. Apps with one customer must cost close to nothing to keep |
| Monitoring and hosting | Same | Cost per month |
| Setups that never go live | Same: setup is free, so live customers carry the cost | Share that go live |
| Losses on mistakes | **New:** depends on the liability decision | Expected loss per setup |

## Stress Tests

Per live setup per month, on the $99 fee alone. Payment revenue isn't included.

> Assumptions: $50 cost at 1,000 payments a month, half of it AI, and all of it growing with usage. That last part is the worst case, because support and hosting won't grow as fast as payments.

| Scenario | Cost | Profit from the fee | Response |
|----------|------|---------------------|----------|
| Baseline | $50 | $49 (49%) | |
| Inference costs 3x | $100 | -$1 | Reroute to cheaper models |
| Heaviest segment doubles | $100 | -$1 | Payment revenue covers it at less than a tenth of a cent per payment |
| Model provider raises prices 50% | $62.50 | $36.50 (37%) | Absorb, or reroute through OpenRouter |
| One customer makes 10x the payments | $500 | -$401 | Payment revenue covers it at about $0.04 per payment |
| One extra hour of support ($30) | $80 | $19 (19%) | Fix whatever caused the call |
| One support hour every week ($130) | $180 | -$81 | The price doesn't work. Setup isn't simple enough. |

**What this shows:**
- **Heavy users are fine if we earn more than about 4 cents per payment.** That's why a flat fee can work, and why our payment revenue figure matters so much.
- **Support is the real threat.** About 1.6 hours a month of support uses up the whole $49. In the long tail, the first customer on each app is the most likely to call.

## Board One-Pager

Per SMB customer per month. The earlier $18k services comparison is gone, because SMBs were never going to buy that.

| | Today | With the Copilot |
|---|---|---|
| Monthly fee | $0 | $99 |
| Cost to serve | _Needed_ | $50 (placeholder) |
| Profit from the fee | $0 | $49, about 50% |
| Payment volume | _Needed_ | Target: up at least 20% |
| Revenue per payment | _Needed_ | _Needed_ |
| **Total profit per customer** | Payment revenue | Payment revenue on higher volume, **plus** $49 |

**How to size it:** extra profit per customer = $49 + (today's payment revenue × 20%).

*Example with made-up numbers:* a customer who brings in $100 a month of payment revenue today would add $49 + $20 = $69 a month.

**Net margin shift:**
- The monthly fee is new recurring revenue, at about 50% margin if the $50 holds.
- Payment revenue grows without much extra cost.
- There's no longer a "16x more integrations" target. That came from replacing $18k services projects.

**60-second script:** "Lots of small businesses run on industry software or an app built just for them, and as AI makes building apps easy, we expect many more to build their own. Payments aren't part of it, so they leave their work to pay, and nobody is going to add payments to each of those apps one by one. With the Copilot, the office manager embeds payments in that software in plain English. We make money twice. They send more payments through us, and they pay $99 a month to keep it running as their software changes. It only works if they can do it without calling us, because support is what would eat the margin. So the first thing we're testing is whether 8 out of 10 people can finish setup alone."
