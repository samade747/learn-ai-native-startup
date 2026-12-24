---
type: Procedure
title: Detecting a likely duplicate transaction
description: How to spot and handle a transaction that may already have been recorded.
status: stable
ksor:
  audience: [public]
  owner: human:samad
  approval: { by: "human:samad", at: 2026-12-23T21:15:37Z }
sources:
  - id: founder-judgment
    resource: "human:samad (interim, pending accountant review), 2026-12-24"
    title: "Founder's operating judgment; no external source governs this operational heuristic"
generated: { by: "claude-sonnet-5/2026-12-24", at: 2026-12-23T21:15:37Z }
---

**Rule:** Two entries with the same amount, the same or adjacent dates (within 2 days), and the same or very similar description are treated as a likely duplicate, not recorded twice without confirmation.

**Example:** Two bank lines both reading "METRO FLOUR SUPPLY 4,250.00 DR," one day apart, with no second delivery or invoice evidence. This is flagged as a likely duplicate rather than recorded as two separate ingredient purchases.

**Required action:** Flag REVIEW, showing both candidate entries side by side. Record only one unless the owner confirms both are genuine separate transactions (for example, two separate deliveries on the same day).

**Note:** This threshold (same amount, within 2 days) is the founder's own operational judgment, not drawn from any accounting standard, and should be revisited once real transaction data is available.
