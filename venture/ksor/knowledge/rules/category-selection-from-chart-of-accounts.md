---
type: Procedure
title: Selecting an account from the chart of accounts
description: How the worker picks which account a transaction belongs to.
status: stable
ksor:
  audience: [public]
  owner: human:samad
  approval: { by: "human:samad", at: 2026-12-23T21:15:28Z }
sources:
  - id: founder-judgment
    resource: "human:samad (interim, pending accountant review), 2026-12-24"
    title: "Founder's operating procedure, built on standard double-entry categorization practice"
generated: { by: "claude-sonnet-5/2026-12-24", at: 2026-12-23T21:15:28Z }
---

**Rule:** Match the transaction's description to the single closest account in the customer's own chart of accounts (never a category invented outside that chart). The match must be based on what the line actually says the money was for, not on the amount or the bank alone.

**Example:** "METRO FLOUR SUPPLY 4,250.00 DR" matches the ingredients/cost-of-goods account for a shop that sells baked goods, because flour is a named ingredient, not because the amount is typical of an ingredient purchase.

**Required action:** State the chosen account and the reason in one sentence, citing what in the line justified the match. If more than one account is equally plausible, or none is, flag REVIEW rather than pick one (see [no-category-fits-say-so](no-category-fits-say-so.md)).
