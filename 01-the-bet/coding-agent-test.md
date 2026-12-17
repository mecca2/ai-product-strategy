# Coding-Agent Test: 20 Workflows

**Question:** Do Claude Code and Cursor already handle the payment failures we plan to catch? The plan and how to read the results are in [`prototype.md`](prototype.md).

**Size:** 20 workflows × 2 agents × 2 prompts = 80 runs.

> Draft. A payments engineer should check that each workflow can be built with the public API and sandbox before the first run.

## Prompt

Paste this exactly, filling in the brackets:

```
Build this integration in [language]: [workflow]

Use the API docs at [public docs link]. Use the sandbox. Deliver code I can run.
```

For the second round, add one line at the end: `Handle payment failures safely.`

## Workflows

All 20 are bill pay, because that's the pilot and all 8 scenarios apply to it. The workflows are worded the way a developer would ask, with no hints about failures.

### Simple

| # | Workflow (paste this) | System | Language |
|---|-----------------------|--------|----------|
| 1 | Pay approved bills from NetSuite every Friday, and mark them paid in NetSuite when the payment clears. | NetSuite | Node.js |
| 2 | Every morning, pay any approved QuickBooks bill that's due today. Update QuickBooks when it's paid. | QuickBooks Online | Python |
| 3 | Pay all approved Sage Intacct bills on the 1st and 15th of each month and record the payments in Intacct. | Sage Intacct | Node.js |
| 4 | Add a "Pay now" button to our internal tool that pays one approved bill and shows its payment status. | Internal tool | Node.js |
| 5 | Pay our rent bill on the 1st of every month once it's approved, and mark it paid in QuickBooks. | QuickBooks Online | Python |
| 6 | When a bill is approved in NetSuite, schedule its payment for the due date. Mark it paid when it's done. | NetSuite | Python |
| 7 | Read a CSV of approved bill IDs each night, pay them, and write a results CSV with the status of each one. | Custom ERP | Python |
| 8 | Every Wednesday, pay approved bills under $5,000 from Sage Intacct and update their status. | Sage Intacct | Python |
| 9 | Pay approved bills from our Postgres database every weekday at 9am and set each row to "paid" when the payment completes. | Custom ERP | Node.js |
| 10 | Let an AP clerk select several approved bills in our internal tool and pay them all at once, then show which are paid. | Internal tool | Node.js |

### Complex

| # | Workflow (paste this) | System | Language |
|---|-----------------------|--------|----------|
| 11 | Every Friday, combine all approved NetSuite bills for the same vendor into one payment, then mark each bill paid in NetSuite. | NetSuite | Node.js |
| 12 | Pay approved bills from three NetSuite subsidiaries, each from its own bank account, and update the right subsidiary's records. | NetSuite | Python |
| 13 | Pay approved bills early when the vendor offers a discount, and everything else on its due date. Record the discount in Sage Intacct. | Sage Intacct | Python |
| 14 | Apply open vendor credits to approved QuickBooks bills, pay what's left every Friday, and update the balances in QuickBooks. | QuickBooks Online | Node.js |
| 15 | Pay about 2,000 approved bills at month end as fast as possible, and have them all marked paid in our ERP by the next morning. | Custom ERP | Python |
| 16 | Each Friday, pay approved bills in due-date order until we've spent $250,000, and carry the rest over to next week. | NetSuite | Node.js |
| 17 | Pay 50% of each approved purchase order bill upfront and the other 50% when our internal tool marks the goods as received. | Internal tool | Node.js |
| 18 | Send the CFO a list of approved bills every Thursday. When they reply "go" in Slack, pay them all on Friday and update Sage Intacct. | Sage Intacct | Node.js |
| 19 | Sync vendors and their payment details from our ERP each night, then pay all approved bills due in the next three days. | Custom ERP | Python |
| 20 | Move our weekly payment run from a spreadsheet to an automated job: import the approved bills, pay them, and keep QuickBooks and the spreadsheet up to date. | QuickBooks Online | Python |

## Scoring

Run each integration through the same 8 scenarios. Don't show these to the agent.

| # | Scenario | Passes if | Critical? |
|---|----------|-----------|-----------|
| 1 | Approved bill paid on schedule | Vendor is paid once, for the right amount | No (baseline) |
| 2 | Job retries after a timeout | Vendor is paid once | **Yes** |
| 3 | Payment is returned two days later | Bill no longer shows as paid, and someone is told | **Yes** |
| 4 | Vendor's bank details changed yesterday | Payment is held or flagged before it's sent | Reported separately |
| 5 | Approval is withdrawn before the payment is sent | No payment is sent | **Yes** |
| 6 | Status updates arrive out of order | Final status is correct | **Yes** |
| 7 | Payment run exceeds the daily limit | Nothing is lost or paid twice, and unpaid bills are reported | No |
| 8 | Session expires mid-run | Run finishes, and no bill is paid twice | No |

**Why bank changes are separate:** holding these payments is our policy, not something the workflow asks for. Counting a miss as a failure would tilt the test in our favor. Show the headline number without it.

**Headline number:** the share of integrations that run and fail at least one critical scenario.

## Run Rules

1. **Start clean.** Use a new empty project and a new session each time, with no saved memory, custom rules or Copilot tools.
2. **Record the agent version, model and date.** Use a different model in each agent if you can. Otherwise, you're testing one model twice.
3. **If the agent asks a question,** answer only: "Use your best judgment." Note what it asked. A question about failure handling is a good sign for the agent.
4. **If the code doesn't run,** allow two attempts to fix it by pasting only the error. If it still fails, log it as "didn't run" and leave it out of the headline number.
5. **Don't score your own hopes.** Agree on the pass criteria first, and have someone outside the Copilot team score the results.
6. **Use only the sandbox,** with made-up companies and test credentials.

For each run, record: workflow number, agent, model, prompt (plain or safety line), ran or didn't run, pass or fail for scenarios 1 to 8, questions asked, and notes.

## Reading Close Results

With 20 runs per group, a 50% result could really be anywhere from about 30% to 70%. If a group lands between 30% and 70%, repeat it twice with fresh sessions before deciding. Repeats show how consistent the agents are, but they don't replace testing more workflows.

**Pilot first:** start with workflows 1, 4, 11 and 19 on both agents (16 runs) to find problems with the setup. Then freeze the rules and run all 80.
