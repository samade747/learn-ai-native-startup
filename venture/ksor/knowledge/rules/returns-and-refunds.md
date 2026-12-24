---
type: Policy
title: Refunds and returns
description: How a refund paid to a customer, or a return received from a supplier, is recorded.
status: stable
ksor:
  audience: [public]
  owner: human:samad
  approval: { by: "human:samad", at: 2026-12-23T21:16:20Z }
sources:
  - id: founder-judgment
    resource: "human:samad (interim, pending accountant review), 2026-12-24"
    title: "Founder's operating judgment, consistent with standard double-entry practice of recording refunds as a reduction of the original account, not new income or expense"
generated: { by: "claude-sonnet-5/2026-12-24", at: 2026-12-23T21:16:20Z }
---

**Rule:** A refund paid to a customer reduces the sales account it originally credited — it is never recorded as a new expense or a second, unrelated transaction. A return received from a supplier reduces the purchase/cost-of-goods account it originally debited.

**Example:** "REFUND TO CUSTOMER FOR CAKE ORDER 12,000.00 DR" is money leaving the account (a debit), and it reduces the sales account that the original 12,000 sale was credited to. Recording it as new income, or as an unrelated expense, would misstate both sales and profit.

**Required action:** Link the refund or return to its original transaction where possible. If no matching original sale or purchase can be found, flag REVIEW rather than record the refund as a standalone entry.
