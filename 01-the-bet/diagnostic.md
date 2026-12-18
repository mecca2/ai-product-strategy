# Three-Axis Vulnerability Diagnostic

## Product

**Product:** Payment Automation Copilot. It embeds payments in the software small and mid-size businesses (SMBs) use to run their business: industry systems, heavily customized ERPs and apps built just for them. These apps are too niche or too customized for anyone to add payments to them one at a time. Someone like an office manager says what they want ("pay approved bills every Friday"). The Copilot works out how their software stores bills, including fields the business added itself. It sets payments up from ready-made parts, then adds them inside the software or hosts them on their own page. It tests the setup against common payment problems, keeps watching after launch, and guides the user when their software changes. It doesn't generate code, and nobody has to write any.

**Not for:** simple integrations with off-the-shelf software such as QuickBooks, Xero or NetSuite. Those are standard integration work, not what the Copilot is for.

**Who it's for:**
- **Primary user:** a non-technical employee at a business that runs on niche or custom software, such as an office manager, bookkeeper or AP clerk.
- **Buyer and approver:** the business owner or finance lead, who approves the setup and sets the limits.
- **Secondary user:** a developer or IT person, who may add the widget to custom software. We don't design for them first.

**The problem:** the business runs in its industry or custom software, but payments happen somewhere else. People leave their work to pay, then come back to record it. Embedding payments in that software needs a developer most SMBs don't have, and nobody can do it for every niche app one at a time: each has few businesses on it, many are customized, and they change without notice.

**Why now:**
- **More custom software:** AI has made building software cheap and easy, so SMBs are more likely to build one-off apps to run their business instead of buying off-the-shelf software. We believe custom software will become much more common among SMBs, and each of those apps is one more place where payments aren't built in and nobody else will add them. *(A belief, not yet measured. Assumption 1 below tests it.)*
- **Setup without a developer:** AI can read an unfamiliar app and turn a plain request into a working setup, so a non-technical employee can do what used to need a developer.

**What we get:** more payment volume, because payments are quicker to set up and easier to use, plus a monthly fee for monitoring and easy changes.

**First workflow:** paying bills. Collecting payments comes next.

**Your Role:** Product Manager

---

## Scores
> Draft, scored from a PM's outside-in view using public information only. Rescored for the SMB focus. Correct anything that doesn't match internal data.
> Convention (from the M1 slide): 1 = pain · 5 = strong, on all three axes. A low Platform Exposure score means *highly exposed*.

### Contextual Moat — 3/5 today, 4/5 once shared app records and monitoring are proven
*Workflow depth × switching cost. Would users leave in a weekend if a competitor showed up?*

**Score rationale:** Once payments run inside the software someone uses every day, with the owner's limits, approvals and history in place, switching is a real hassle. Monitoring and guided changes give customers a reason to stay each month. These users are also unlikely to build this themselves in Claude or ChatGPT. But ease of use can be copied, and the niche software vendor could add payments itself. The lasting parts are our payment network, a shared record for each long-tail app, and what we learn when payments or those apps break.

**Named attacker:** the niche software vendor adding its own payments, as the largest industry platforms already have. It's already where the user works. Smaller and customized apps are less likely to, which is where we focus. *(Replace/confirm after partner challenge. An earlier version named bill pay built into QuickBooks, which no longer applies because off-the-shelf software is out of scope.)*

---

### Data Advantage — 4/5
*Proprietary signal that compounds with usage. What do you see that OpenAI doesn't?*

**Score rationale:** We see which setups lead to returned, duplicate or held payments, and what breaks when a connected app changes. A renamed field in one customer's industry app can warn every other customer using that app, and how one distribution ERP stores bills helps with the next one. AI labs don't see this. Not a 5: volume starts small, and competitors with their own payment networks see similar outcomes.

**Named attacker:** Ramp. It runs its own bill pay and cards, so it sees similar payment outcomes across more of a customer's spend. *(Replace/confirm after partner challenge.)*

---

### Platform Exposure — 3/5
*Encroachment risk × pivot speed. If Apple/Google/OpenAI ships your hero feature native — then what?*

**Score rationale:** Coding tools are less of a threat now, because our user won't open one. Two others matter more. Niche software vendors own the screen and the API we rely on, and could block us or add payments themselves. General AI agents are also learning to work inside any app, with no code and no connector needed. Our protection is that money still has to move through a licensed network with approvals, limits and someone watching.

**Named attacker:** general AI agents that can operate any app, such as ChatGPT and Microsoft Copilot, followed by the niche software vendors themselves. *(Replace/confirm after partner challenge.)*

---

## Top Vulnerability
Every niche app is new to us at first, so setup may need our help each time. If an unfamiliar app needs a support call, the $99 price doesn't work. Second, the long tail may be smaller than it looks: if most SMBs run on off-the-shelf software, there's little left for the Copilot.

## Launch Approval Policy (proposed, not approved)

> No engineer reviews a launch. Fixed tests, the owner's approval and a small trial run take that place, and the learning loop makes them better over time. Risk and legal still need to agree to this.

| Question | Proposed answer |
|----------|-----------------|
| Who approves a launch? | The business owner or finance lead. Never the person who set it up. |
| What has to happen first? | Every required test passes. Fixed rules decide that, not the AI. |
| What limits the damage if we're wrong? | The first run is a trial of a few small bills. After that, the owner's limits per payment and per week apply. |
| What if the Copilot isn't sure? | It asks one plain question. If it still isn't sure, the setup stays in test mode. |
| What about niche and custom software? | Same rules. The parts are ours and don't change. Only how the app stores bills and where payments are placed are new, and the user confirms any field the Copilot hasn't seen before. |
| What needs a new approval later? | Any change to who gets paid, how much or when |
| Who is liable if a payment goes out twice? | **Open, for legal.** Options: (a) the customer, with our tests as advice; (b) we cover losses up to a cap when a required test missed the problem; (c) a paid guarantee tier |
| Who decides this policy, and by when? | Product, risk and legal, within 30 days of pilot kickoff. Owner: _to be named_ |

**Why this can work without engineers:** the Copilot configures approved parts and doesn't write new code, so there's less that can go wrong in ways we haven't tested.

**What to be honest about:** the learning loop knows nothing on day one. Early on, safety comes from the fixed tests, the trial run and low limits. See the autonomy levels in [`compounding-system.md`](../05-the-guardrails/compounding-system.md).

## Untested Assumptions

| # | Assumption | Test | Pass mark | Owner | Deadline | Result |
|---|------------|------|-----------|-------|----------|--------|
| 1 | Enough SMBs run on niche or custom software, and the share is growing | Count our SMB customers whose main business software is industry-specific, heavily customized or custom-built. Ask how long they've had it and whether AI helped build it | At least 20% of SMB customers, or of their payment volume, and custom software more common among customers who started in the last 2 years | Copilot PM + data | Week 2 | _Not run_ |
| 2 | Non-technical people can set this up alone, even on an app we haven't seen | [Usability test](usability-test.md) with 10 SMB employees on industry or custom software | At least 8 of 10 finish without help | Copilot PM | Week 2 | _Not run_ |
| 3 | They want payments inside their software more than in a separate system | 10 interviews with people at businesses that run on industry or custom software | At least 6 of 10 describe leaving their software to pay as a weekly problem and would switch | Copilot PM | Week 4 | _Not run_ |
| 4 | It increases payment volume | Compare pilot customers' payment volume before and after | Up at least 20% per customer after 60 days | Copilot PM | Day 60 of pilot | _Not run_ |
| 5 | They'll pay $99 a month | Ask pilot customers to keep paying after the free period | At least 5 of 10 pay | Copilot PM | End of pilot | _Not run_ |
| 6 | It's safe without an engineer reviewing launches | Check a sample of launches afterward | No duplicate or misdirected payments, and no more than 1 in 20 setups with a problem the tests missed | Risk | First 50 launches | _Not run_ |

Pass marks are proposals. Agree on them before running the tests.

## Confidence Level
**M**: the problem is easier to explain, less exposed to coding tools, and sits in software nobody can add payments to one app at a time. But nothing has been tested with SMB users, and we don't yet know how big the long tail is.

---

## Notes for M2 and beyond
- **Requirement:** Model-agnostic. All AI calls go through OpenRouter (or an equivalent router), never one vendor's API directly, so any model can be swapped in.
- **M2 (The Moat):** build the flywheel around payment outcomes, shared app records and app changes (`02-the-moat/data-flywheel.md`).
- **M5 (The Guardrails):** with no engineer in the launch path, the tests, limits and learning loop carry the risk. If they miss something that double-pays a vendor, we own that.
- **Expected partner challenges:** "Why wouldn't the industry software vendor just add payments?" and "Is the long tail big enough to matter?"
