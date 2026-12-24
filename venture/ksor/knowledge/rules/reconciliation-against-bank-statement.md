---
type: Procedure
title: Reconciling recorded entries against the bank statement
description: How recorded transactions are checked against the bank's own record each month.
status: stable
ksor:
  audience: [public]
  owner: human:samad
  approval: { by: "human:samad", at: 2026-12-23T21:16:14Z }
sources:
  - id: founder-judgment
    resource: "human:samad (interim, pending accountant review), 2026-12-24"
    title: "Founder's operating procedure, following standard bank reconciliation practice"
generated: { by: "claude-sonnet-5/2026-12-24", at: 2026-12-23T21:16:14Z }
---

**Rule:** Every recorded entry for a month must be matched to a line on the bank or cash statement for that period before the month is considered reconciled. A recorded entry with no matching bank line, or a bank line with no recorded entry, is an open discrepancy.

**Example:** If the books show a 4,250 ingredient purchase on the 5th but the bank statement shows no matching debit that month, this is an open discrepancy, not an entry that can be left as-is.

**Required action:** List every open discrepancy by amount and date. A month cannot be closed (see [month-end-closing-criteria](month-end-closing-criteria.md)) while any discrepancy remains unresolved or unexplained.
