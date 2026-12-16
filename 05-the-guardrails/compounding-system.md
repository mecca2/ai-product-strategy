# Compounding System Design

## Feedback Loops

**Purpose:** Map which loops learn, which just scale, and where the gap creates vulnerability.

### Loop 1: Recursive Learning

| Field | Entry |
|-------|-------|
| Input | Failed sandbox tests, fixes developers apply, edit or reject, and live payment incidents the review missed |
| Output | New golden rows and test scenarios, fixes pre-applied on the next build for that company, tuned prompts and confidence thresholds |
| Compounds? | Y |
| Status | active |
| Why | Every correction has an owned path to the golden set through the HITL review. Caveat: in Claude Code and Cursor we only see our tool calls, so edits developers make afterward are lost. |

### Loop 2: Cross-Domain Transfer

| Field | Entry |
|-------|-------|
| Input | Tests and fixes learned in AP pay, and fixes learned on one ERP (e.g. NetSuite) |
| Output | Starting tests for getting paid and vendor sync, and suggested fixes for other ERPs |
| Compounds? | N |
| Status | broken |
| Why | Everything is organized by workflow, so a returned payment learned in AP payment isn't reused when a developer builds getting paid. Each new workflow or ERP starts close to zero. |

### Loop 3: Network Intelligence

| Field | Entry |
|-------|-------|
| Input | Anonymized fixes from every integration, and payment outcomes across our network: returns, failed bank verifications, vendor bank changes, fraud patterns |
| Output | A shared scenario library ranked by how often each fix is needed, and a bad bank change flagged once protects every customer paying that vendor |
| Compounds? | Y |
| Status | active |
| Why | Each new integration makes the next company's review catch more. Caveat: volume is small, and the data only keeps flowing if production access runs through the review. |

### Live diagnostic

| Metric | Value |
|--------|-------|
| Loops mapped | 3 |
| Loops that actually compound | 2 (Loops 1 and 3) |
| Active / Broken / Missing | 2 / 1 / 0 |
| System health | **Moderate.** The two loops that compound are tied to real payments, but Loop 2 is broken, so every new workflow starts over. |

### The Freeze Test
*Freeze your model for 3 months, about one frontier cycle. Do you still win?*

**Yes, and mostly for the right reason.** The advantage doesn't come from the model. Pass/fail comes from the sandbox and the safety checklist, and those keep getting better with a frozen model because every integration adds tests and every live payment adds outcomes. The risk is policy, not the model: if we don't require the review for production access, the data stops flowing and a better frontier model closes the gap.

**Real moat to name:** (1) our payment rails and production access, (2) a sandbox and scenario library built from real payment failures, (3) our network view of returns, bank changes and fraud across businesses and vendors, (4) a versioned golden set that proves an integration is safe to the customer's controller or auditor. Items 2 to 4 only hold if production access runs through the review.

## Broken loop

**Broken loop identified by partner:** Loop 2, Cross-Domain Transfer. Tests and fixes are filed by workflow, so what we learn in bill pay doesn't carry into getting paid, vendor sync or a new ERP. This is the gap a competitor attacks first, because they only need to cover one workflow well.

**Fix plan (what changes Monday morning):**
1. Tag every test, fix and incident by failure type (duplicate payment, returned payment, stale approval, bank change, out-of-order webhook) instead of by workflow.
2. Keep one shared scenario library keyed by failure type that bill pay, getting paid and vendor sync all pull from.
3. When a new workflow or ERP build starts, load every matching scenario from the library automatically.
4. A fix learned on one ERP is offered as a suggested fix on the others, and only becomes a golden row once it passes in the sandbox.
5. Owner: the Copilot PM plus one payments engineer, with a weekly 30-minute review.
6. Success measures, reviewed monthly: share of a new workflow's first tests that came from another workflow (target 50%), bugs caught on the first build of a new workflow, and repeat-failure rate.

## Context Connectivity

**How does knowledge flow across teams and domains?**
Sandbox test results show which fixes developers need. Payments engineers review low-confidence and failed cases and turn corrections into golden rows. Live monitoring catches returns and webhook errors after launch. Our payment ops and risk teams see returns, bank changes and fraud across the network. Flow is strongest from sandbox tests to the golden set, and weakest from our payment operations back to the Copilot.

**Where does it silo?**
- Our payment ops and fraud data (returns, bank changes) sit in risk systems and don't reach the scenario library.
- Developer support tickets stay in the support tool and aren't linked to specific Copilot suggestions.
- Bill pay and getting paid keep separate tests, so a fix in one never reaches the other (Loop 2 is broken).
- In Claude Code and Cursor we only see our tool calls, not the code developers change afterward.
- Returns arrive days after a payment and aren't always traced back to the integration or fix that caused them.
- Payments API changes don't automatically update the golden set, so tests can lag the API.

## Governance Policy

**Scope:**
**Autonomy boundaries:**
**Escalation triggers:**
**Audit cadence:**
**Regulatory exposure (EU AI Act / other):**

## Agent Topology
<!-- If using agents: what can each agent do? What can't it do? Who approves what? -->

## Shadow AI Audit

| Tool | Owner | Risk Level | Decision |
|------|-------|-----------|----------|
| | | H / M / L | keep / govern / kill |
| | | H / M / L | keep / govern / kill |
| | | H / M / L | keep / govern / kill |

**Total tools found:**
**Tools after triage:**
**Estimated hidden spend:**
