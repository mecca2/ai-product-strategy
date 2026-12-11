-- Leader: Core intelegenence to build payment integration in a businesses existing software, payment simulation, and production access 
-- Filler: Personalized Launch Plan: After the review passes, the Copilot writes up the evidence: which scenarios it ran, what failed, what was fixed, which money-moving steps there are, and a rollback plan. It's formatted for the customer's security team, controller or auditor.
-- Killer: Production always on agent monitoring: Ensure payment integrations work seamless for life of integration after integration is live. 

# Cost Curve & Pricing Strategy

## Cost Model

| Cost Category | Per-User/Month | Notes |
|--------------|----------------|-------|
| Inference (primary model) | | Mid + Frontier, ~$0.05–0.48/req |
| Inference (cascading/triage) | | Small, ~$0.003/req (monitoring alerts) |
| Infrastructure | | |
| Data/storage | | |
| Human-in-the-loop | | |
| **Total AI COGS** | | Blended ~$0.084/req |

## Cascading Strategy
<!-- Cheap model → frontier model routing logic -->

**Triage model:** Haiku-class
**Frontier model:** Fable 5.2
**Routing rule:** Small for alerts, Mid for chat + scenarios, Frontier only for new code + live incidents
**Expected cascade ratio:** 65% / 20% / 15%

## Pricing Model

**Strategy:** Penetrate. Get as many integrations live on BILL as possible
**Unit:** A live integration per month
**Current pricing:** API access is free; BILL earns on payments moved
**Proposed AI pricing:** Free to build, $99 per live integration per month (includes monitoring)
**Model:** outcome-based

## Stress Tests

| Scenario | Impact on Margin | Response |
|----------|-----------------|----------|
| Inference costs 3x | | |
| Heaviest segment doubles | | |
| Model provider raises prices 50% | | |

## Board One-Pager
<!-- Before/After: Old SaaS revenue vs. AI usage revenue for your product -->

Per live integration per month (one-time build fees spread over 12 months).

**Before (pro services: we build and monitor it for the customer):**
- Revenue: $150/hr × 120 hrs build ($18k, = $1,500/mo) + $500/mo managed monitoring = $2,000/mo
- COGS: $1,200/mo (fixed, people: engineer build time at ~$90/hr + monitoring support)
- Gross margin: 40%

**After (AI-enabled):**
- Revenue: $0 base + $99 × 1 live integration = $99/mo
- COGS: $30/mo (variable: monitoring, AI build cost spread over 12 months, hosting)
- Gross margin: 70%

**Net margin shift:**
- Δ margin %: +30 pts · Δ gross $: $800 → $69 per integration per month
- **Why margin % moves:** Engineers' hours are replaced by AI that costs cents per request.
- **Gross $ / NRR wins:** Services can only build as many integrations as we have engineers. At 12x more live integrations we pass services gross $, and the Copilot has no capacity limit. Every live integration also moves payments on BILL, which isn't counted here.
- **Hedge:** If adoption stays under 12x, raise the price ($99 is far below the $18k the work used to cost). Model-agnostic through OpenRouter, so AI costs can move to a cheaper model.

**60-second script:** "Today an integration means our engineers build and monitor it for the customer: about $18k to build plus $500 a month, at 40% margin, and we can only take on as many as we have engineers. With the Copilot, the customer builds it themselves for free and pays $99 a month once it's live, at 70% margin. We make less per integration, so we need 12 times more of them to pass services gross profit. Software doesn't run out of engineers, and every integration moves payments on BILL. If adoption comes in slower, we raise the price."