# Data Flywheel Map

> Score each loop 1-5. Your weakest loop is where competitors attack first.
> The four loops below are the M2 starting point - adapt if your product has 2 or 6 loops instead of 4.

## Flywheel Loops

| Loop | What It Measures | Score 1 | Score 5 | Score |
|------|------------------|---------|---------|-------|
| **Correction** | Do users fix AI outputs? Is that signal captured and reused? | No capture | Automated retraining | 3/5 |
| **Preference** | Does the product learn individual / team preferences over time? | Stateless | Deep personalization | 3/5 |
| **Domain Context** | Does usage in one area improve quality in adjacent areas? | Siloed | Cross-domain transfer | 2/5 |
| **Network** | Does each new user / team make the product better for everyone? | Isolated | Strong network effects | 4/5 |

> Scored from the prototype design and a PM's outside-in view. "Today" means what the Copilot captures at pilot launch, not what our platform already does. **These are design scores.** Nothing is live yet, so no loop has been observed compounding.

### Correction Loop - 3/5
**What you capture today:** Every failed payment scenario and the fix the user applies (one-time payment ID, reopen the bill on a return, hold after a vendor bank change, re-check approval before paying), stored as a structured record tied to the scenario that caught it. After launch, real payment outcomes (returns, duplicates, failed bank verifications) show whether the safety review was right.
**How it compounds:** A fix learned once is pre-applied on the next build for that company, so later integrations start further along. Post-launch incidents the review missed become new seeded scenarios in the test set. Not a 4 or 5: fixes are reused as rules and library entries, not fed back into model retraining, and a missed bug is only labeled after it costs someone money.

### Preference Loop - 3/5
**What you capture today:** A company payment profile built from what the user connects and describes: payment run day, when a bill counts as paid (sent vs. cleared), the approval workflow found in their software, the large-payment threshold that needs a second approver, and how to handle returns and vendor bank changes. Every preference is visible and can be switched off.
**How it compounds:** The next integration starts from the profile instead of a blank form, and post-launch monitoring uses the same rules to decide what counts as a problem. Not higher: a company builds only a handful of integrations, so the loop turns slowly, and preferences are company-level, not per person.

### Domain Context Loop - 2/5
**What you capture today:** Scenarios and fixes are organized by workflow (pay bills first), and the software profiles (NetSuite, Salesforce, Business Central) are learned per connection. Little of what is learned in paying bills is reused in getting paid or syncing vendors yet.
**How it compounds:** The potential is real, because the same failures recur across workflows: a returned payment, a stale approval or a changed bank account looks alike whether money is going out or coming in. That transfer isn't built, so today each new workflow or software starts close to zero.

### Network Loop - 4/5
**What you capture today:** Anonymized fixes from every integration feed our shared scenario library, with how often each fix is needed across the network (for example, a one-time payment ID is needed in about 9 of 10 builds). Payment Automation Copilot also sees payment outcomes across its whole network of businesses and vendors (returns, bank-detail changes, fraud patterns), which no coding tool or AI lab sees.
**How it compounds:** Each new integration adds scenarios and outcome data, so the next company's review catches more before launch, and a vendor bank change flagged for one customer can protect every customer paying that vendor. Not a 5: integration volume is small next to consumer scale, and the effect only holds if production access runs through the review so the data keeps flowing.

**Total Flywheel Score: 12/20**
**Weakest Loop:** Domain Context (2/5). Each new workflow (getting paid, vendor sync) or new software starts nearly from scratch, which is exactly where a vertical competitor like Ramp or a unified API like Unified.to can match Payment Automation Copilot by covering one workflow well.
**Fix for weakest loop:** Tag every scenario, fix and post-launch incident by failure type (duplicate payment, returned payment, stale approval, vendor bank change, out-of-order status), not by workflow. A new getting-paid or vendor-sync build then starts with every relevant scenario already learned from bill pay, and a fix learned in one connected software is offered for the others. Measure it as the share of scenarios in a new workflow's first build that came from another workflow, with a target of 50% or more by the end of the pilot.

---

## Encroachment Threat Assessment

> Estimates, not research. Timelines and percentages are judgment calls.

### 1. Platform Encroachment
**Attacker:** Claude Code / Microsoft Copilot
**Vector:** Finance teams describe a payment run in plain English and Microsoft builds it inside their ERP.
**Time-to-threat:** 6-12 months
**% of value at risk:** ~35%. Building from plain English becomes free. Testing, the safety review and production access stay ours.

### 2. Vertical Competitor
**Attacker:** Ramp
**Vector:** Payment automation that runs on Ramp's own bill pay and card rails.
**Time-to-threat:** 3-6 months
**% of value at risk:** ~20%. Only customers willing to switch rails, but they're the fast-growing ones.
**Data they have that we don't:** Card and employee spend alongside bills, so they see more of each customer's money.

### 3. Adjacent Expansion
**Attacker:** Workato, Zapier and Unified.to
**Vector:** A ready-made "weekly payment run" template that calls our API and skips our review.
**Time-to-threat:** 3-6 months
**% of value at risk:** ~25%. They take simple automations. They don't see payment results, so they can't learn what breaks.
**Distribution advantage:** Already connected to the customer's ERP and approved by IT.

**What decides all three:** whether we require the safety review before going live. If it does, and it also covers integrations built through aggregators, every attacker that uses our rails has to go through us. Two gaps remain:
- **Aggregators:** if Unified.to or Zapier can use its own production access for all its customers, those customers never meet the review. The proposed policy in [`diagnostic.md`](../01-the-bet/diagnostic.md) closes this.
- **Ramp:** it runs its own rails, so the review doesn't slow it down at all.

### One company, three roles: Anthropic
| Role | What we depend on | Response |
|------|-------------------|----------|
| Supplier | Frontier model for code planning and incident root cause | Route through OpenRouter and prove a backup model with the eval harness |
| Channel | Claude Code is where many developers will meet our MCP tools | Support Cursor and the portal equally; track the share of builds from each |
| Competitor | Claude Code can write payment code without us | Compete on test evidence, production access and payment outcomes, not code |

OpenRouter only reduces the supplier risk.

---

## 90-Day Encroachment Plan

*Your partner played the Big Tech attacker. What was their plan to kill you?*

**Attacker:** Pampa - Meta Muse 
**Attack vector (target the weakest loop):** Domain context 
**Weeks 1-4 - what they ship:** Currated payment integrations as in chat 
**Weeks 5-8 - how they poach users:** Ability to automate payments using muse to generate the integrations 
**Weeks 9-12 - why users don't come back:** Muse extends payments to other business critical skills that business needs to operate 
**Your defense:** Regulatory, learning curve within the payment 
