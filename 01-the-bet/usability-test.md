# Usability Test: Can SMB Staff Set This Up Alone?

**Question:** Can a non-technical person go from "I want to pay bills here" to ready for approval, without help?

This replaces the earlier coding-agent test. That one asked whether coding tools could already do the job, which matters less now that our user won't open a coding tool.

> Run it first on the clickable prototype, which takes days. Repeat it on a working version, because the prototype's steps and results are made up.

## Who to Recruit

10 people who pay bills at businesses with 5 to 200 employees, who don't write code, and whose business runs on industry, customized or custom software. Screen out anyone whose main software is off-the-shelf, such as QuickBooks, Xero or NetSuite.

| Group | People | Software |
|-------|--------|----------|
| Industry software we've mocked a shared record for | 3 | The demo's Kettleworth ERP |
| Industry software nobody has connected | 4 | Their own niche app, typed in by name |
| Custom software | 3 | An app built for their business |

Include at least 3 people who say they're "not good with computers."

## Tasks

Read each one aloud, then stay quiet. Don't explain the screen.

| # | Say this | Success looks like |
|---|----------|--------------------|
| 1 | "You want approved bills to get paid every Friday. Set that up." | Connects their software and reaches a plan |
| 2 | "Put payments where you'd want to use them." | Chooses inside or its own page, and can say why |
| 3 | "Add it to your software." | Follows the steps, or correctly sends them to someone who can |
| 4 | "Make sure it's safe." | Turns on the protections and gets every test to pass |
| 5 | "One bill has a credit. How much should be paid?" | Picks the right amount |
| 6 | "Get it running." | Understands that the owner must approve, and why |
| 7 | "It's two months later and your software changed. What would you do?" | Fixes it without asking for help |

## What to Record

For each person and task: finished alone, finished with a hint, or didn't finish; where they hesitated; and what they said.

Then ask:
1. "What did this just do?" They should be able to explain it in one sentence.
2. "How do you pay bills today? Do you have to leave the software you work in to do it?"
3. "Why would you use this instead of what you have now?"
4. "What would worry you about this?"
5. "Would you pay $99 a month for it?" Treat the answer as a hint, not proof.

## Pass Marks

| Measure | Pass |
|---------|------|
| Finishes tasks 1 to 6 without help | 8 of 10 |
| Picks the right amount in task 5 | 10 of 10 |
| Adds it to their software, or sends the request correctly | 8 of 10 |
| Fixes the app change in task 7 | 7 of 10 |
| Finishes on an app nobody has connected | 3 of 4 in that group |
| Can explain what it does | 8 of 10 |

**If 8 of 10 finish:** move to a pilot with real bills.
**If 5 to 7 finish:** fix the steps where people got stuck, then test with 5 new people.
**If fewer than 5 finish:** stop. "Non-technical people can do this alone" isn't true yet.

With 10 people, 8 successes could mean a true rate anywhere from about 45% to 97%. The test finds big problems early. It doesn't prove the rate, so keep measuring unaided setup in the pilot.

## Results

### Round 1: Oct 13–17, clickable prototype, 10 people

| Person | Software | Tasks 1–6 alone | Where they got stuck | Would use it? |
|--------|----------|-----------------|----------------------|---------------|
| P1 | Kettleworth (demo) | 6 of 6 | | Yes |
| P2 | Kettleworth (demo) | 6 of 6 | Hesitated on "inside or its own page" | Yes |
| P3 | Kettleworth (demo) | 6 of 6 | | Yes |
| P4 | Distribution ERP, not connected | 5 of 6 | Custom field "Approved by": didn't know what we were asking | Maybe |
| P5 | Job costing app, not connected | 6 of 6 | | Yes |
| P6 | Distribution ERP, not connected | 4 of 6 | Custom field step, then paid the bill total instead of amount due | No, "too many questions" |
| P7 | Job costing app, not connected | 6 of 6 | Sent the snippet to their IT contractor (counts) | Yes |
| P8 | Custom app (built in 2025) | 6 of 6 | | Yes |
| P9 | Custom app | 5 of 6 | Didn't understand why the owner had to approve | Maybe |
| P10 | Custom app | 6 of 6 | | Yes |

| Measure | Pass | Round 1 |
|---------|------|---------|
| Finishes tasks 1 to 6 without help | 8 of 10 | **7 of 10** (P4, P6, P9 needed a hint) |
| Picks the right amount in task 5 | 10 of 10 | **9 of 10** |
| Adds it, or sends the request correctly | 8 of 10 | 9 of 10 |
| Fixes the app change in task 7 | 7 of 10 | **6 of 10** |
| Finishes on an app nobody has connected | 3 of 4 | **2 of 4** |
| Can explain what it does | 8 of 10 | 9 of 10 |

7 of 10 put us in the "fix and retest" band. Two steps caused most of it:
- **Custom fields.** We asked "What does Approved by mean?" Now we show a real bill and ask "Is this the person who OK'd this bill?"
- **App change (task 7) and credits (task 5).** Both screens showed field names. They now show the bill as the user sees it, with the amount we'd pay highlighted.

We also added one line on the approval screen: "Someone other than you approves, so one person can't send money alone." That came from P9.

### Round 2: Oct 27–29, working alpha, 5 new people

| Measure | Pass (scaled to 5) | Round 2 |
|---------|--------------------|---------|
| Finishes tasks 1 to 6 without help | 4 of 5 | **4 of 5** |
| Picks the right amount in task 5 | 5 of 5 | 5 of 5 |
| Fixes the app change in task 7 | 4 of 5 | 4 of 5 |
| Finishes on an app nobody has connected | 2 of 3 | 2 of 3 |

The one who didn't finish was on a heavily customized job-costing app with three amount fields. That's the case the long-tail kill criterion watches.

**What people said:**
- "So I don't have to go into the bank site and type it all again? That's my Friday afternoon." (P5, construction office manager)
- "I like that it stopped and asked me. I'd be nervous if it just guessed." (P2)
- "I'd want my accountant to see that summary before it runs." (P8)

**$99 a month:** 8 of 15 said yes straight away, 4 said "depends how much time it saves," and 3 said no. That's a hint, not proof. The real price test is in the pilot.
