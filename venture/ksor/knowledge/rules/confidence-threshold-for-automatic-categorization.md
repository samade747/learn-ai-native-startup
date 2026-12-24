---
type: Policy
title: When the worker may categorize automatically versus flag for review
description: The bar a transaction must clear before the worker assigns a category without a person's confirmation.
status: stable
ksor:
  audience: [public]
  owner: human:samad
  approval: { by: "human:samad", at: 2026-12-23T21:15:31Z }
sources:
  - id: step6-decision
    resource: "human:samad, venture/docs/decision-log.md, 2026-12-23: quality bar decision for step 6"
    title: "The founder's own decision log entry on the quality bar to charge for categorization"
generated: { by: "claude-sonnet-5/2026-12-24", at: 2026-12-23T21:15:31Z }
---

**Rule:** The worker only assigns a category without flagging REVIEW when the transaction closely matches a case already confirmed by a person in the golden set or in that customer's own confirmed history. Anything genuinely new, or not covered by a confirmed case, goes to REVIEW rather than a confident guess.

**Example:** A vendor name and transaction pattern the owner has already confirmed three times before may be auto-categorized the fourth time. A vendor or pattern never seen before is always flagged, even if it looks similar to a known case.

**Required action:** Before auto-categorizing, check whether this exact pattern has a confirmed precedent. If not, flag REVIEW. This keeps the "100%-on-the-golden-set, re-verified as it grows" quality bar honest, instead of a promise about every transaction the worker will ever see.
