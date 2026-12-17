# Kill Switch Audit

> The model plans, writes code and explains. It never decides pass/fail: sandbox scenarios and the safety checklist do. Swapping providers can't weaken the gate.

## Vendor Dependency Assessment

| Dimension | Current State | Risk Level | 48-Hour Action |
|-----------|--------------|------------|---------------|
| **Provider** | One frontier model for the portal / no-code path. Editor path (Claude Code, Cursor) uses the developer's own model via MCP. | M | Pick a backup provider. Lock in no-training, no-retention terms. |
| **Abstraction** | Every AI call goes through one `Copilot` interface. Simulation and review are deterministic. | L | Keep it. Provider SDKs live in one adapter only. |
| **Routing** | All model calls go through OpenRouter, so any model can be used without being tied to one vendor's API or contract. | L | Cheap model for chat, frontier for plan + code. Failover set in OpenRouter. Keep the OpenAI-compatible API so we can go direct if OpenRouter itself becomes the risk. |
| **Eval** | 8 scenarios + seeded-bug target. No provider comparison. | H | Nightly harness on both providers: 95%+ of seeded bugs caught, zero missed duplicate payments or bank changes, ≤25% false alarms. |

## Portability Score
**Partial.** Built to be portable and OpenRouter removes single-vendor lock-in, but there's no eval harness yet, so a 48-hour swap isn't proven.

## If [primary vendor] doubles pricing tomorrow:
Move chat and explanations to the cheaper model. Safety gate and editor path don't change. Only portal margin takes the hit.

## If [primary vendor] ships a competing product:
They can write payment code. They can't get our sandbox, payment outcomes, scenario library or production access. Make our MCP tools the step their agent has to call, and switch providers if needed.

## Data Terms
| Item | Status | Owner | Evidence |
|------|--------|-------|----------|
| No training on our data (each model provider) | Unverified | _To be named_ | _Link to contract_ |
| Zero retention (each model provider) | Unverified | _To be named_ | _Link to contract_ |
| OpenRouter data handling | Unverified | _To be named_ | _Link to terms_ |

## Action Plan
- **This week:** Set up OpenRouter, pick backup model, confirm data terms, single-adapter rule.
- **This month:** Eval harness v1 (8 scenarios + 60 seeded bugs each for duplicate payments and bank changes) on both providers.
- **Next month:** Add 60 seeded bugs each for returned payments, stale approvals and out-of-order webhooks (300 in total).
- **This quarter:** Fire drill: flip 100% of staging traffic, time it.
