---
type: Policy
title: An unclear or unfamiliar vendor name
description: How to handle a transaction whose vendor name doesn't clearly indicate what the money was for.
status: stable
ksor:
  audience: [public]
  owner: human:samad
  approval: { by: "human:samad", at: 2026-12-23T21:15:19Z }
sources:
  - id: founder-judgment
    resource: "human:samad (interim, pending accountant review), 2026-12-24"
    title: "Founder's operating judgment"
generated: { by: "claude-sonnet-5/2026-12-24", at: 2026-12-23T21:15:19Z }
---

**Rule:** If a vendor's name gives no clear clue to what was bought or paid for (an abbreviation, a generic name, or a name not seen before), the worker does not guess a category from the name alone.

**Example:** "A.R. ENTERPRISES 5,500.00 DR" with no other description and no history of this vendor in prior records. The name alone doesn't say whether this is inventory, a service, or something else.

**Required action:** Flag REVIEW, asking the owner what this vendor supplies. Once confirmed once, later transactions from the same vendor may use the confirmed category, provided the amount and pattern are consistent with prior confirmed entries.
