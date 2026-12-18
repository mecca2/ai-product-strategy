# Payment Automation Copilot: clickable prototype (v3)

A front-end-only demo, built from the spec in [`../prototype.md`](../prototype.md). Maya, an office manager who doesn't write code, adds bill payments to the niche industry software her company runs on. It has no payments built in, and nobody would add them for one app this niche.

Flow: **Connect → Describe → Plan → Add it → Test → Review → Go live.**

**Everything is mocked and deterministic.** There are no payments API calls, AI model calls, secrets or logins, and no network requests after the page loads. Companies, vendors and amounts are fictional.

| Software | How payments get there | Try |
|---|---|---|
| Niche app we've seen before | Shared app record, connected through the app's own API. Custom fields are checked with the user. Bills are marked paid in the app. | Kettleworth ERP (fictional) |
| Niche app nobody has connected | Our widget, added as a page, tab or link. Bills come from an export. Status shows in the widget. This setup starts the app's shared record. | Procore, Yardstick Lumber POS, or type any name |
| Custom software | The same widget, with one snippet to paste | Our own app (or any name with "our", "custom" or "internal") |
| Off-the-shelf software | **Out of scope.** The Copilot explains it's for software built around a business, and stops. | QuickBooks Online, Xero, NetSuite, Sage Intacct, Business Central |

Every in-scope app can use the hosted page instead.

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # type-checks, then writes static files to dist/
npm run preview    # serves dist/ locally
```

## Deploy it

Merging to `main` publishes to GitHub Pages. `dist/` is static with relative paths, so it also works on Netlify or Vercel.

## Demo path

Use the 90-second script in [`../prototype.md`](../prototype.md). Good extras: ask the chat "Can I approve this myself?", open the launch summary, or add payments to "our own app" at the end to show the widget guide and what the Copilot remembered.

## Where things live

| Path | What it is |
|---|---|
| `src/mock/copilot.ts` | The mock Copilot behind a small interface, plus the chat and its refusals |
| `src/mock/data.ts` | Which apps are in scope, shared app records and their steps, plan, tests, checks, bills, price and sample results |
| `src/mock/memory.ts` | What the Copilot remembers between setups |
| `src/components/steps/Place.tsx` | Choosing where payments live, and the guides for adding them |
| `src/components/Health.tsx` | After launch: app changes, everyday changes and unexplained problems |

## Decisions

- **Demo-only controls** are labeled on screen: Dana's approval, and the jump to after the trial run.
- **Steps for real apps are samples.** They haven't been checked against each vendor's current menus.
- **Off-the-shelf software is out of scope.** Simple integrations with apps like QuickBooks are standard work. The Copilot embeds payments in niche and custom software.
- **Apps without a shared record** can't be updated by us yet, so bills come from an export and status shows in the widget.
- **The snippet and page address** use `example.invalid`, so they don't lead anywhere.
- **Changing where payments live** before launch removes the owner's approval.
- **The amount question is asked again** on each new app, because apps store amounts differently.
- **Chat refusals** use simple keyword rules, so unusual wording can slip through to the standard answer. Nothing in the chat can turn payments on.
- **Trial bills** are the two smallest. The Summit Packaging bill is $3,966.80 after its credit.
- **Layout** has a 1280px minimum width. Phones are out of scope.
