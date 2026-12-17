# Three-Axis Vulnerability Diagnostic

## Product

**Product:** Payment Automation Copilot. It helps non-technical people at small and mid-size businesses (SMBs) automate payments inside the software they already use. Someone like an office manager says what they want ("pay approved bills every Friday"). The Copilot sets it up from ready-made parts, then adds it inside their software or hosts it on its own page. It tests the setup against common payment problems, keeps watching after launch, and guides the user when their software changes. It doesn't generate code, and nobody has to write any.

**Who it's for:**
- **Primary user:** a non-technical employee who pays the bills, such as an office manager, bookkeeper or AP clerk.
- **Buyer and approver:** the business owner or finance lead, who approves the setup and sets the limits.
- **Secondary user:** a developer or IT person, who may add the widget to custom software. We don't design for them first.

**The problem:** paying bills means jumping between systems, retyping details and checking what cleared. Building an integration needs a developer most SMBs don't have.

**What we get:** more payment volume, because payments are quicker to set up and easier to use, plus a monthly fee for monitoring and easy changes.

**First workflow:** paying bills. Collecting payments comes next.

**Your Role:** Product Manager

---

## Scores
> Draft, scored from a PM's outside-in view using public information only. Rescored for the SMB focus. Correct anything that doesn't match internal data.
> Convention (from the M1 slide): 1 = pain · 5 = strong, on all three axes. A low Platform Exposure score means *highly exposed*.

### Contextual Moat — 3/5 today, 4/5 once connectors and monitoring are proven
*Workflow depth × switching cost. Would users leave in a weekend if a competitor showed up?*

**Score rationale:** Once payments run inside the software someone uses every day, with the owner's limits, approvals and history in place, switching is a real hassle. Monitoring and guided changes give customers a reason to stay each month. These users are also unlikely to build this themselves in Claude or ChatGPT. But ease of use can be copied, and non-technical users have other simple options, such as bill pay already built into their accounting software. The lasting parts are our payment network, certified connectors and what we learn when payments or connected apps break.

**Named attacker:** bill pay built into QuickBooks and other accounting software. It's already where the user works, with nothing to set up. *(Replace/confirm after partner challenge. The first version named Unified.to, which matters less now because it sells to developers.)*

---

### Data Advantage — 4/5
*Proprietary signal that compounds with usage. What do you see that OpenAI doesn't?*

**Score rationale:** We see which setups lead to returned, duplicate or held payments, and what breaks when a connected app changes. A renamed field in one customer's software can warn every other customer using that app. AI labs don't see this. Not a 5: volume starts small, and competitors with their own payment networks see similar outcomes.

**Named attacker:** Ramp. It runs its own bill pay and cards, so it sees similar payment outcomes across more of a customer's spend. *(Replace/confirm after partner challenge.)*

---

### Platform Exposure — 3/5
*Encroachment risk × pivot speed. If Apple/Google/OpenAI ships your hero feature native — then what?*

**Score rationale:** Coding tools are less of a threat now, because our user won't open one. Two others matter more. Accounting and ERP vendors own the screen where we embed, and could limit us or add the feature themselves. General AI assistants are also learning to act inside business apps, with no code needed. Our protection is that money still has to move through a licensed network with approvals, limits and someone watching.

**Named attacker:** the software we embed in (QuickBooks, NetSuite), followed by general AI assistants such as ChatGPT and Microsoft Copilot. *(Replace/confirm after partner challenge.)*

---

## Top Vulnerability
Non-technical users may not get through setup on their own, or may be happy with the bill pay they already have. If setup needs a support call, the $99 price doesn't work. If built-in bill pay is good enough, there's no reason to add us.

## Launch Approval Policy (proposed, not approved)

> No engineer reviews a launch. Fixed tests, the owner's approval and a small trial run take that place, and the learning loop makes them better over time. Risk and legal still need to agree to this.

| Question | Proposed answer |
|----------|-----------------|
| Who approves a launch? | The business owner or finance lead. Never the person who set it up. |
| What has to happen first? | Every required test passes. Fixed rules decide that, not the AI. |
| What limits the damage if we're wrong? | The first run is a trial of a few small bills. After that, the owner's limits per payment and per week apply. |
| What if the Copilot isn't sure? | It asks one plain question. If it still isn't sure, the setup stays in test mode. |
| What about custom software? | Same rules. The widget is ours and doesn't change, so only the bill data and where it's placed are new. |
| What needs a new approval later? | Any change to who gets paid, how much or when |
| Who is liable if a payment goes out twice? | **Open, for legal.** Options: (a) the customer, with our tests as advice; (b) we cover losses up to a cap when a required test missed the problem; (c) a paid guarantee tier |
| Who decides this policy, and by when? | Product, risk and legal, within 30 days of pilot kickoff. Owner: _to be named_ |

**Why this can work without engineers:** the Copilot configures approved parts and doesn't write new code, so there's less that can go wrong in ways we haven't tested.

**What to be honest about:** the learning loop knows nothing on day one. Early on, safety comes from the fixed tests, the trial run and low limits. See the autonomy levels in [`compounding-system.md`](../05-the-guardrails/compounding-system.md).

## Untested Assumptions

| # | Assumption | Test | Pass mark | Owner | Deadline | Result |
|---|------------|------|-----------|-------|----------|--------|
| 1 | Non-technical people can set this up alone | [Usability test](usability-test.md) with 10 SMB employees | At least 8 of 10 finish without help | Copilot PM | Week 2 | _Not run_ |
| 2 | They want this more than the bill pay they already have | 10 interviews with people who pay bills at SMBs | At least 6 of 10 describe jumping between systems as a weekly problem and would switch | Copilot PM | Week 4 | _Not run_ |
| 3 | It increases payment volume | Compare pilot customers' payment volume before and after | Up at least 20% per customer after 60 days | Copilot PM | Day 60 of pilot | _Not run_ |
| 4 | They'll pay $99 a month | Ask pilot customers to keep paying after the free period | At least 5 of 10 pay | Copilot PM | End of pilot | _Not run_ |
| 5 | It's safe without an engineer reviewing launches | Check a sample of launches afterward | No duplicate or misdirected payments, and no more than 1 in 20 setups with a problem the tests missed | Risk | First 50 launches | _Not run_ |

Pass marks are proposals. Agree on them before running the tests.

## Confidence Level
**M**: the problem is easier to explain and less exposed to coding tools. But nothing has been tested with SMB users, and built-in bill pay is a strong alternative.

---

## Notes for M2 and beyond
- **Requirement:** Model-agnostic. All AI calls go through OpenRouter (or an equivalent router), never one vendor's API directly, so any model can be swapped in.
- **M2 (The Moat):** build the flywheel around payment outcomes and app changes (`02-the-moat/data-flywheel.md`).
- **M5 (The Guardrails):** with no engineer in the launch path, the tests, limits and learning loop carry the risk. If they miss something that double-pays a vendor, we own that.
- **Expected partner challenge:** "Why wouldn't I just use the bill pay in QuickBooks?"
