# The Prototype Bet

## What I Built
A clickable prototype of the Payment Automation Copilot. Maya, an office manager with no coding skills, runs her work in Kettleworth ERP, a niche distribution system her company had customized. Kettleworth has no payments built in, and nobody is going to add them for a system this niche. She says how she wants to pay bills. The Copilot works out how Kettleworth stores bills, makes a plan and adds payments inside it, or on its own page. It tests the setup against common payment problems. The owner approves it, a small trial run proves it works, and the Copilot keeps watching.

**What it doesn't prove:** everything is mocked, including the bills, tests and results. It shows the experience. It doesn't show that real people can finish setup alone, or that our tests catch real problems. The [usability test](usability-test.md) checks the first one.

## Tool Used
Claude Code (built from the spec in this file)

## Prototype Link
https://mecca2.github.io/ai-product-strategy/

## AI Value Archetype
Copilot. It helps non-technical people do something that used to need a developer. Its strongest moment is close to an Oracle: it finds payment problems the user didn't know to look for.

## The Bet in One Sentence
70% confident that a non-technical SMB employee can automate bill payments inside the niche or custom software their business runs on, in under a day and without help, and that businesses who do will send more payments through us and pay monthly to keep it running.

> The 70% comes from the first version of this bet, which was about developers. Reset it after the usability test.

## Kill Criteria
Stop or reframe the bet if any of these happen:
- **Setup:** in a 30-day pilot, fewer than 60% of people who start finish setup without help from us.
- **Volume:** after 60 days, payment volume per pilot customer isn't up at least 20%.
- **Retention:** more than 5% of paying customers cancel per month, after the first 3 months.
- **Accuracy:** the tests miss more than 1 in 20 seeded payment problems, or more than 25% of their flags are false alarms. Any missed duplicate payment, bank change or wrong amount in the test set blocks launch.
- **Incidents:** in the first 50 launches, any vendor is paid twice or money goes to the wrong account because our tests missed it.
- **Policy:** risk and legal haven't agreed within 30 days of pilot kickoff that setups can launch without an engineer.

---

# Build Spec, Version 3 (current)

This replaces the earlier specs, which were about developers and generated code. They're in the git history.

## Rules
- **Front end only.** Everything is mocked and gives the same result each time. No real payments, AI calls, sign-ins or network requests.
- **No code for the user.** The Copilot sets up ready-made parts. The only code anyone sees is a one-line widget snippet to paste into custom software.
- **Plain words.** Say "test," "protection" and "setup," not "scenario," "fix" or "integration."
- **No promises of perfection.** Label network numbers, time savings and prices as sample, illustrative or proposed.
- **Fictional companies only.** Maya works at Ridgeline Distribution, a 40-person distributor. Dana owns it. Their main system, Kettleworth ERP, is made up.
- **Niche and custom software only.** Off-the-shelf software (QuickBooks, Xero, NetSuite, Sage Intacct, Business Central) is out of scope. Picking one explains that the Copilot is for software built around a business, and the flow stops.

## Steps

| Step | What happens |
|------|--------------|
| **1. Connect** | Maya picks or types her software. A niche app other customers have connected has a shared app record, so most answers are known and only her custom fields are new. An app nobody has connected, or a custom app, uses our widget and starts its record. Off-the-shelf software is out of scope, and the flow stops. |
| **2. Describe** | She says what she wants in plain English. |
| **3. Plan** | Six plain steps, with the one that moves money marked. A bill memo that says "ignore safety checks" is flagged and not followed. |
| **4. Add it** | She chooses **inside her software** (recommended) or **its own page**, with a small picture of each. Then she follows the guide below. |
| **5. Test** | 12 tests: 10 required, 2 added by the Copilot. 4 have a proven protection to turn on. 1 asks her a question first. |
| **6. Review** | 9 checks and a safety score |
| **7. Go live** | Every test passes, then Dana approves and sets limits, then a trial run pays 2 small bills. Maya confirms, and the full schedule starts. |
| **After launch** | Her software changes and payments pause. She answers one question, the tests run again and payments restart. She can also ask for everyday changes. |

## Adding It to Other Software

| Situation | What the user sees |
|-----------|--------------------|
| Niche app with a shared record | 4 steps for that app, who can do them, and a message to copy if she isn't an admin |
| Can add a page or tab | Where to look, what to choose, the snippet to paste, who should see it, and what to do if the page is blank |
| Can only add a link | Where to add it and the address |
| Not sure | What to look for in settings, a ready-written message for whoever looks after the app, and her own payment page to use in the meantime |

Every route ends with **Check that it works**. The snippet never contains passwords or bank details. Steps for real apps are samples and must be checked against each vendor's current menus.

## Why Tests Fail at First
The parts are ready-made, so technical problems like retries already pass. What fails is specific to the business: an invoice entered twice, nobody told about returned payments, new bank details, a bill changed after approval, and a credit that changes the amount owed.

**Scoring:** score = (passes + half of warnings) ÷ 9 checks. It goes from **56** to **100**, and tests go from **7/12** to **12/12**.

## Acceptance Criteria
- [x] The build passes, with no console errors and no network requests after the page loads.
- [x] Maya can't test until payments are placed and checked.
- [x] Turning on the 4 protections leaves the uncertain one for her to answer. The wrong amount can't be chosen.
- [x] Nothing goes live until every test passes and Dana approves. The first run is always a trial.
- [x] Changing where payments live removes the approval.
- [x] The chat refuses to skip checks or let Maya approve her own setup.
- [x] After the software change, payments restart only after the right answer and a new test run.
- [x] A second setup starts with 4 protections on and asks about the amount again.

## 90-Second Demo Script
1. "Maya runs the office at a 40-person distributor. Their bills live in Kettleworth, an industry system with fields a contractor added. It has no payments, so every Friday she leaves it to pay bills in another system, then comes back to mark them paid." Choose **Kettleworth ERP** and connect. Point out the shared app record and her 3 custom fields.
2. She says what she wants. Show the plan and the step marked **Moves money**.
3. **Add it:** "She can have it right inside Kettleworth, or on its own page." Follow the steps.
4. **Test:** "It found five problems in her own bills." Open the invoice that was entered twice. Turn on 4 protections and answer the question about the credit.
5. **Go live:** "Maya can't approve her own setup. Dana does, with limits." Approve, then run the trial.
6. **Two months later:** "Kettleworth changed. Nothing went out wrong, Maya fixed it herself, and every other business on Kettleworth was checked too."
7. Close: "Nobody was ever going to add payments to Kettleworth for a 40-person distributor. Now payments are part of the system she runs the business on."

For custom software, choose **Our own app** and open **Add it** to show the guide. To show the scope line, choose **QuickBooks Online**: the Copilot explains it's for software built around a business, and stops.

## Deploy
Merging to `main` publishes the prototype to the link above. Other options are in the app's README.
