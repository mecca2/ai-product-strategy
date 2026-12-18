# Kill Switch Audit

> The model understands requests, suggests settings and explains. It never decides whether a test passed, and it never writes code. Swapping providers can't weaken the safety checks.

## Vendor Dependency Assessment

| Dimension | Current State | Risk Level | 48-Hour Action |
|-----------|--------------|------------|---------------|
| **Provider** | One frontier model for planning and for working out app changes. We pay for every call. | M | Pick a backup provider. Lock in no-training, no-retention terms. |
| **Abstraction** | Every AI call goes through one `Copilot` interface. Tests and safety checks don't use AI. | L | Keep it. Provider SDKs live in one adapter only. |
| **Routing** | All model calls go through OpenRouter, so any model can be used without being tied to one vendor's API or contract. | L | Cheap model for chat, stronger model for plans and app changes. Failover set in OpenRouter. Keep the OpenAI-compatible API so we can go direct if OpenRouter itself becomes the risk. |
| **Eval** | Nightly harness since Nov 3: 28 golden rows + 360 seeded problems on both models. Primary 98.3%, backup 96.9%, zero critical misses on either. | L | Keep it nightly. Any model or prompt change must pass it first. |

## Portability Score
**Proven.** Fire drill on Nov 21: all test traffic moved to the backup model in 29 hours, inside the 48-hour target. The backup is cleared for live traffic. The slow part was waiting on the backup provider's zero-retention paperwork, which is now signed.

## If [primary vendor] doubles pricing tomorrow:
Move more work to the cheaper model. Safety checks don't change. With a flat $99 price, we absorb the cost, so margin takes the hit.

## If [primary vendor] ships a competing product:
A chat assistant could read a niche app and start payments for SMBs. It wouldn't have our payment network, shared app records, owner limits or monitoring. Let assistants call our setup so we still handle the money, and switch providers if needed.

## App Dependency
Models aren't the only dependency. We also rely on the niche and custom apps we embed in. There are many of them, each with few of our customers, and most don't tell anyone before they change.

| Dependency | Risk | Action |
|------------|------|--------|
| A connected app changes a field or menu | H: it will happen often, with no notice | Check each app before every run, pause and ask the user, then update the app's shared record for everyone on it |
| An app vendor closes its API or adds its own payments | M | Move those customers to the hosted page and bill-list upload |
| An app blocks embedded pages | M | Offer a link instead |

## Data Terms
| Item | Status | Owner | Evidence |
|------|--------|-------|----------|
| No training on our data (each model provider) | Verified | Head of security | Both contracts, signed Oct 28 and Nov 19 |
| Zero retention (each model provider) | Verified | Head of security | Same contracts |
| OpenRouter data handling | Verified | Head of security | Enterprise terms, zero-retention routing only |

## Action Plan
- **This week:** Set up OpenRouter, pick backup model, confirm data terms, single-adapter rule.
- **This month:** Eval harness v1 (12 tests + 60 seeded problems each for duplicates, bank changes and wrong amounts) on both providers.
- **Next month:** Add 60 seeded problems each for returned payments, changed bills and lost connections (360 in total).
- **This quarter:** Fire drill: move all test traffic to the backup model, time it.
