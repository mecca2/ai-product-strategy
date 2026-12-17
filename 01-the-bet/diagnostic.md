# Three-Axis Vulnerability Diagnostic

## Product
<!-- Name the product you're diagnosing. Real product at your company — not a hypothetical. -->

**Product:** Payment Automation Copilot, an AI copilot for building money-movement integrations. A developer describes the payment workflow they want ("pay approved bills from our ERP every Friday"). The Copilot plans the endpoints and writes the code, then does what a generic coding tool can't: it runs the integration through realistic payment scenarios in the sandbox (returns, failed vendor bank verification, rejected approvals, duplicate attempts), reviews it against our payment-safety checklist, and becomes the fast path to production access. It works inside the developer's editor (Claude Code, Cursor) through our MCP tools, not only in the portal.
**Your Role:** Product Manager

---

## Scores
> Draft, scored from a PM's outside-in view using public information only; correct anything that doesn't match internal data.
> Convention (from the M1 slide): 1 = pain · 5 = strong, on all three axes. A low Platform Exposure score means *highly exposed*.

### Contextual Moat — 4/5 if the review is required, 2/5 today
*Workflow depth × switching cost. Would users leave in a weekend if a competitor showed up?*

**Score rationale:** When code moves real money, a bug means a duplicate payment or an unpaid vendor, so developers lean toward the tool from the company that runs the payment rails rather than a generic coding agent. The Copilot sits on the critical path to go-live: payment simulation and safety review lead straight to production access, and after launch it keeps watching integration health (failed payments, webhook errors). That depth can't be copied from outside, because it needs our sandbox, payment rules and production keys. Not a 5: this only holds if we tie production access to the safety review. If the review is optional, developers skip it; if it's slow, it becomes friction.

**Named attacker (from partner challenge):** Unified.to, which offers access to our payments API through one unified API and MCP server. A developer can reach our payment rails that way and skip our review and the Copilot entirely. *(Replace/confirm after partner challenge.)*

---

### Data Advantage — 4/5
*Proprietary signal that compounds with usage. What do you see that OpenAI doesn't?*

**Score rationale:** Every simulated payment, safety review and post-launch failure shows how money-movement integrations break, tied to real payment outcomes (returns, holds, failed bank verifications) that only Payment Automation Copilot sees. Each integration that goes live makes the next review sharper, so the advantage compounds, and no AI lab or coding tool has this data. Not a 5: the number of integrations is small compared with consumer-scale data, and the "how to call the API" knowledge stays public.

**Named attacker (from partner challenge):** Ramp. It runs its own bill pay and card rails, offers its own MCP server that coding agents can connect to, and has a path for building and listing integrations, so it sees comparable payment-outcome data across more of a customer's spend. *(Replace/confirm after partner challenge.)*

---

### Platform Exposure — 3/5
*Encroachment risk × pivot speed. If Apple/Google/OpenAI ships your hero feature native — then what?*

**Score rationale:** Code generation is still a commodity: developers write code in Claude Code, Cursor and GitHub Copilot, and those tools keep improving. The change is that the Copilot no longer competes with them. It ships inside them as Payment Automation Copilot MCP tools, and its hero feature is payment simulation, safety review and production access, which no AI platform can ship without our rails. Remaining exposure: Anthropic, OpenAI and Cursor own the surface and decide how tools appear, and if their agents get good enough at payment code, developers may see less need for the review.

**Named attacker (from partner challenge):** Claude Code and Cursor, which own the developer's workspace and could make our tools feel optional for simple integrations. *(Replace/confirm after partner challenge.)*

---

## Top Vulnerability
The moat rests on a policy decision that hasn't been made yet: tying production access to the Copilot's safety review. If the review is optional, developers skip it; if it's mandatory but slow, they route around it through unified APIs.

## Production Access Policy (proposed, not approved)

> This is the decision the moat depends on. Until it's approved, score Contextual Moat at 2/5.

| Question | Proposed answer |
|----------|-----------------|
| Who must pass the review? | Every integration that moves money in production, whether or not the Copilot built it |
| What about aggregators (Unified.to, Zapier, Workato)? | The same rule applies to each customer integration they run. An aggregator's own production access doesn't cover its customers. **To confirm:** can we identify each customer integration behind an aggregator's credentials? |
| Who grants access? | Every automatic check must pass, then a person approves |
| How long can it take? | One business day at most. If we miss that often, developers will route around us. |
| Who is liable if an approved integration pays twice? | **Open, for legal.** Options: (a) the developer stays liable and the review is advisory; (b) we cover losses up to a cap when a required check missed the bug; (c) a paid guarantee tier |
| Who decides, and by when? | Product, risk and legal, within 30 days of pilot kickoff. Owner: _to be named_ |

## Untested Assumptions

| # | Assumption | Test | Pass mark | Owner | Deadline | Result |
|---|------------|------|-----------|-------|----------|--------|
| 1 | General coding agents miss payment failures | Coding-agent test (see `prototype.md`) | At least 50% of agent-built integrations fail one or more critical scenarios | Copilot PM | Week 1 | _Not run_ |
| 2 | Developers will accept a required review | 10 interviews with developers who recently launched a payment integration, then the pilot | At least 7 of 10 would accept it at one business day; 40% pilot completion | Copilot PM | Week 4 (interviews) | _Not run_ |
| 3 | Customers will pay $99 a month plus usage | Price test with pilot customers | At least 5 of 10 commit in writing | Copilot PM | End of pilot | _Not run_ |
| 4 | The review reduces live payment incidents | Compare the first 90 days with integrations that skipped the Copilot | Lower incident rate per 1,000 payments | Payments engineering lead | 90 days after first launches | _Not run_ |

Pass marks are proposals. Agree on them before running the tests.

## Confidence Level
**M**: much stronger than a portal-only Copilot, but it depends on that policy decision and on the reviews being accurate enough that we trust them with real money.

---

## Notes for M2 and beyond
- **Requirement:** Model-agnostic. All AI calls go through OpenRouter (or an equivalent router), never one vendor's API directly, so any model can be swapped in.
- **M2 (The Moat):** design the flywheel around payment outcomes, not code generation (`02-the-moat/data-flywheel.md`).
- **M5 (The Guardrails):** an AI that approves money-movement code carries real liability. If it passes a bug that double-pays vendors, we own that.
- **Expected partner challenge:** Moat 4/5, and whether a required review is a moat or just a toll booth.
