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
**What you capture today:** Every test that fails during setup and the protection the user turns on (hold duplicate invoices, reopen returned bills, wait after a bank change, ask again when an approved bill changes). After launch, returned, duplicate and held payments show whether the tests were right.
**How it compounds:** A protection used once is on from the start in that company's next setup. Problems the tests missed become new tests for everyone. This loop replaces engineer review, so it matters more than before. Not a 4 or 5: it has no real data yet, and some problems only show up after money has moved.

### Preference Loop - 3/5
**What you capture today:** How the company pays: the payment day, when a bill counts as paid, approval rules, the owner's limits, and how to handle returns and bank changes. Every preference is visible and can be switched off.
**How it compounds:** The next setup starts filled in, and monitoring uses the same rules to decide what looks wrong. Not higher: an SMB may only set this up once or twice, so the loop turns slowly.

### Domain Context Loop - 2/5
**What you capture today:** Each connected app's fields, approval settings and recent changes. Problems are filed by workflow (paying bills first).
**How it compounds:** Two kinds of learning could carry over: what breaks in one app helps every customer on that app, and problems found paying bills also apply to collecting payments. Neither is built yet, so each new app starts close to zero.

### Network Loop - 4/5
**What you capture today:** Which protections each kind of business needs, which app changes break setups, and payment outcomes across our network (returns, bank changes, fraud patterns). All shared without company names.
**How it compounds:** When an app changes, the first customer to hit it helps everyone else on that app. A suspicious bank change at one business can protect every customer paying that vendor. Not a 5: volume starts small.

**Total Flywheel Score: 12/20**
**Weakest Loop:** Domain Context (2/5). SMBs use hundreds of different apps. If each one starts from zero, setup stays slow and competitors only need to do one app well.
**Fix for weakest loop:** Keep one shared record per app (fields, approval settings, where to add the widget, recent changes) and file every problem by type, not by workflow. A customer connecting an app we've seen should start with most of it filled in. Measure it as the share of setup answers the Copilot already knows for a repeat app, with a target of 70% by the end of the pilot.

---

## Encroachment Threat Assessment

> Estimates, not research. Timelines and percentages are judgment calls, redone for the SMB focus.

### 1. Platform Encroachment
**Attacker:** accounting and ERP software with built-in bill pay (QuickBooks, NetSuite)
**Vector:** Bill pay is already there, with nothing to set up.
**Time-to-threat:** Now
**% of value at risk:** ~35%. Customers with one accounting system may not need us. Those who also work in industry or custom software still do.

### 2. Vertical Competitor
**Attacker:** Ramp and Melio
**Vector:** Simple bill pay for SMBs, with their own payment networks.
**Time-to-threat:** Now to 6 months
**% of value at risk:** ~25%. They ask customers to work in their app. We put payments in the customer's app, and that has to matter to users.
**Data they have that we don't:** Card and employee spend alongside bills.

### 3. Adjacent Expansion
**Attacker:** Zapier and Make, and AI assistants such as ChatGPT and Microsoft Copilot
**Vector:** "Pay my approved bills every Friday" as a no-code template or a chat request.
**Time-to-threat:** 6-12 months
**% of value at risk:** ~20%. They can start a payment. They don't offer owner limits, a trial run or someone watching when it breaks.
**Distribution advantage:** People already use them every day.

**Is this harder to copy because users aren't technical?** Partly. Our user won't build this in a coding tool, so that threat is lower. But simple setup can be copied by anyone who sells to the same people. What's hard to copy is the payment network, a tested connector for each app, and knowing what breaks.

### Depending on the apps we embed in
QuickBooks or NetSuite could limit our connector or copy the feature. To reduce that risk, offer the hosted page for every customer, spread across many apps, and put effort into industry and custom software that the big vendors don't serve.

---

> The partner exercise below was done for the first version. It still applies: Meta targets small businesses with easy, in-chat payments, which is now closer to our market.

## 90-Day Encroachment Plan

*Your partner played the Big Tech attacker. What was their plan to kill you?*

**Attacker:** Pampa - Meta Muse 
**Attack vector (target the weakest loop):** Domain context 
**Weeks 1-4 - what they ship:** Currated payment integrations as in chat 
**Weeks 5-8 - how they poach users:** Ability to automate payments using muse to generate the integrations 
**Weeks 9-12 - why users don't come back:** Muse extends payments to other business critical skills that business needs to operate 
**Your defense:** Regulatory, learning curve within the payment 
