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
**What you capture today:** Each connected app's fields, the custom fields each business added, approval settings and recent changes. Problems are filed by workflow (paying bills first).
**How it compounds:** Three kinds of learning could carry over: what one customer teaches us about an app helps every customer on that app; how one kind of app stores bills (distribution ERPs, construction job costing) helps with the next app of that kind; and problems found paying bills also apply to collecting payments. None is built yet, so each new app starts close to zero.
**Why this loop is now the product:** we only serve the long tail, where many apps have a handful of our customers each and some (custom software) have exactly one. If this loop doesn't turn, every setup is a first setup.

### Network Loop - 4/5
**What you capture today:** Which protections each kind of business needs, which app changes break setups, and payment outcomes across our network (returns, bank changes, fraud patterns). All shared without company names.
**How it compounds:** When an app changes, the first customer to hit it helps everyone else on that app. A suspicious bank change at one business can protect every customer paying that vendor. Not a 5: volume starts small.

**Total Flywheel Score: 12/20**
**Weakest Loop:** Domain Context (2/5). The long tail has thousands of industry and custom apps. If each one starts from zero, setup stays slow, support eats the price, and a competitor only needs to do one vertical well.
**Fix for weakest loop:** Keep one shared record per app (fields, approval settings, where to add the widget, recent changes), group apps by kind so patterns carry over to apps we haven't seen, and file every problem by type, not by workflow. Measure two things by the end of the pilot: the share of setup answers the Copilot already knows for a repeat app (target 70%), and for an app nobody has connected (target 40%).

---

## Encroachment Threat Assessment

> Estimates, not research. Timelines and percentages are judgment calls, redone for the SMB focus.

### 1. Platform Encroachment
**Attacker:** niche and industry software vendors adding their own payments
**Vector:** Payments built into the industry app, often through an embedded-payments provider. The largest vertical platforms already do this.
**Time-to-threat:** Now for the biggest verticals; slow for small, customized and custom apps
**% of value at risk:** ~30%. Concentrated in the most popular industry apps. The smaller and more customized the app, the less likely its vendor builds payments, which is why we focus there.

> Off-the-shelf accounting software (QuickBooks, NetSuite) is no longer the main threat: it's out of scope, and businesses that run on niche or custom software still work outside it all day.

### 2. Vertical Competitor
**Attacker:** integration tools (Zapier, Make, Workato) and local IT contractors who build one-off connections; Ramp and Melio further back
**Vector:** A contractor builds a custom export or script for one business. Ramp and Melio offer simple bill pay, but in their own app. We put payments inside the software the business runs on.
**Time-to-threat:** Now
**% of value at risk:** ~20%. One-off builds work until the app changes, and nobody is watching when they break. Ramp and Melio still ask people to leave their software to pay, so they're ~10% at most.
**Data they have that we don't:** Contractors know each customer's customizations in depth. Ramp has card and employee spend alongside bills.

### 3. Adjacent Expansion
**Attacker:** AI agents that can operate any app, such as ChatGPT and Microsoft Copilot
**Vector:** "Read the approved bills in Kettleworth and pay them every Friday", with no connector at all. This attacks the long tail directly, because the agent doesn't care how niche the app is.
**Time-to-threat:** 6-12 months
**% of value at risk:** ~25%. They can read an app and start a payment. They don't offer owner limits, a trial run, a record of what breaks in each app, or someone watching when it does.
**Distribution advantage:** People already use them every day.

**Is this harder to copy because users aren't technical?** Partly. Our user won't build this in a coding tool, so that threat is lower. But simple setup can be copied by anyone who sells to the same people. What's hard to copy is the payment network, a shared record for each long-tail app, and knowing what breaks when those apps change.

### Depending on the apps we embed in
A niche app vendor could close its API, block embedded pages or add payments itself. Because we're spread across thousands of small apps, no single vendor can hurt us much, but each one can strand its own customers. To reduce that risk, offer the hosted page and bill-list upload for every customer, so payments keep working when an app closes the door.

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
