-- Leader: Core intelegenence to build payment integration in a businesses existing software, payment simulation, and production access 
-- Filler: Personalized Launch Plan: After the review passes, the Copilot writes up the evidence: which scenarios it ran, what failed, what was fixed, which money-moving steps there are, and a rollback plan. It's formatted for the customer's security team, controller or auditor.
-- Killer: Production always on agent monitoring: Ensure payment integrations work seamless for life of integration after integration is live. 

# Cost Curve & Pricing Strategy

## Cost Model
| Feature | Complexity | Model tier | Cost/req | Volume % | Weighted |
|---------|------------|------------|----------|----------|----------|
| Monitoring alerts for integration anomalies | Simple | Small | $0.003 | 65% | $0.002 |
| Copilot chat, test scenarios, fixes, Launch Plan | Medium | Mid | $0.050 | 20% | $0.010 |
| Code planning, incident root cause | Complex | Frontier | $0.480 | 15% | $0.072 |
| **Blended** | | | | 100% | **$0.084** |

## Cascading Strategy
<!-- Cheap model → frontier model routing logic -->

**Triage model:** Haiku-class
**Frontier model:** Fable 5.2
**Routing rule:** Small for alerts, Mid for chat + scenarios, Frontier only for new code + live incidents
**Expected cascade ratio:** 65% / 20% / 15%

## Pricing Model

**Strategy:** Penetrate. Get as many integrations live on the platform as possible
**Unit:** A live integration per month, plus usage above the included amount
**Current pricing:** API access is free; Payment Automation Copilot earns on payments moved
**Proposed AI pricing (to be tested):** Free to build, then $99 per live integration per month. That includes monitoring and average usage (about $50 of cost to serve). Above that, $2 for every $1 of extra cost.
**Model:** subscription plus usage
**Before launch:** customers shouldn't see our costs, so translate the usage charge into a unit they can predict, such as payments monitored.

**What would change this price:** pilot customers won't pay $99, or payment revenue per integration is high enough that charging at all slows growth. Test $99 plus usage against free with payments.

## Stress Tests

Per live integration per month, at a flat $99 with no usage charge.

> Assumption: AI inference is half of the $50 COGS. The real split is needed. Above roughly 49%, a 3x rise in inference cost makes a flat $99 unprofitable.

| Scenario | COGS | Gross profit | Response |
|----------|------|--------------|----------|
| Baseline | $50 | $49 (49%) | |
| Inference costs 3x | $100 | -$1 | Reroute to cheaper models, then reprice. The usage charge doesn't fix this one. |
| Heaviest segment doubles | $100 | -$1 | Usage charge: $199 revenue, $99 profit (50%) |
| Model provider raises prices 50% | $62.50 | $36.50 (37%) | Absorb, or reroute through OpenRouter |
| One customer uses 10x the average | $500 | -$401 | Usage charge: $999 revenue, $499 profit (50%) |
| One hour of engineer review ($90) | $140 | -$41 | Cap the included review time |

**What this shows:** a flat price breaks at about 2x average usage, and $49 of profit buys about 33 minutes of engineer time. The usage charge fixes the first problem. Only better automation or a review cap fixes the second.

The 2x and 10x rows assume all COGS grow with usage. Build cost and some hosting won't, so treat them as the worst case.

## Costs and Revenue Not Yet Modeled

| Item | Why it matters | Input needed |
|------|----------------|--------------|
| Engineer review | Production approvals, escalations and live fixes all need a person | Minutes per integration per month |
| Abandoned builds | Building is free, so live integrations carry the cost of unfinished ones. If 40% of builds go live, each one carries the cost of 2.5 builds. | AI cost per build; share of builds that go live |
| Payment revenue | Every live integration moves payments. This is probably the largest upside. | Net revenue per integration per month |
| COGS split | Decides how exposed we are to model prices | Inference vs. hosting vs. spread build cost |

## Board One-Pager
<!-- Before/After: Old SaaS revenue vs. AI usage revenue for your product -->

Per live integration per month. Excludes the unmodeled items above.

| | Services, year 1 | Services, year 2+ | Copilot |
|---|---|---|---|
| Revenue | $2,000 ($18k build spread over 12 months + $500 monitoring) | $500 (monitoring only) | $99 |
| COGS | $1,200 ($900 build labor + $300 monitoring) | $300 | $50 |
| Gross profit | $800 | $200 | $49 |
| Gross margin | 40% | 60% | about 50% |
| Copilot integrations needed to match one services integration | about 16 | about 4 | |

Build basis: 120 hours, billed at $150/hr and costing about $90/hr. The Copilot column stays at $50 in year 2, although its cost should fall once the build is paid off.

**Net margin shift:**
- **Year 1:** +10 pts; gross profit falls from $800 to $49 per integration per month.
- **Year 2+:** about 10 pts *lower* than services, before any drop in Copilot costs. Don't pitch this as a lasting margin gain.
- **The real case is volume:** services can only build as many integrations as we have engineers. The Copilot can serve far more, as long as engineer review stays small.
- **Hedge:** If adoption stays under 16x, raise the price ($99 is far below the $18k the work used to cost). AI costs can also move to a cheaper model through OpenRouter.

**60-second script:** "Today a payment integration means our engineers build and monitor it: about $18k to build plus $500 a month. We can only take on as many as we have engineers. With the Copilot, the customer builds it for free, then pays $99 a month plus usage once it's live. We make much less per integration, so we need about 16 times more of them to match first-year services profit, and about 4 times more after that. This is a volume bet, not a margin bet. Every live integration also moves payments, and that revenue isn't in these numbers yet. Two things could break it: too much engineer review, and customers who won't pay. The pilot measures both."
