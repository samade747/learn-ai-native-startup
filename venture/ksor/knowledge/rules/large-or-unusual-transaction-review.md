---
type: Policy
title: Large or unusual transactions always go to review
description: Transactions above a size or risk threshold are never categorized automatically, regardless of how clear they look.
status: stable
ksor:
  audience: [public]
  owner: human:samad
  approval: { by: "human:samad", at: 2026-12-23T21:15:50Z }
sources:
  - id: founder-judgment
    resource: "human:samad (interim, pending accountant review), 2026-12-24"
    title: "Founder's own operating threshold; no external source sets this figure, and it should be reviewed with a qualified accountant and adjusted per customer"
generated: { by: "claude-sonnet-5/2026-12-24", at: 2026-12-23T21:15:50Z }
---

**Rule:** A transaction that is unusually large for the shop (far above its typical transaction size), or goes to or comes from a payee the shop has no prior history with, is always flagged for human review before being categorized — even if the category otherwise looks obvious.

**Example:** "LARGE WIRE TRANSFER TO UNKNOWN PAYEE 250,000.00 DR" for a shop whose typical transactions are in the low thousands. Even if a category seems plausible, the size and unfamiliarity of the payee mean it must go to a person first.

**Required action:** Flag REVIEW with the reason stated (size, unfamiliar payee, or both). Never auto-categorize a transaction this large or this unusual, regardless of confidence.

**Note:** The specific size threshold that counts as "unusually large" must be set per customer, based on their typical transaction volume, not a fixed number across all customers.
