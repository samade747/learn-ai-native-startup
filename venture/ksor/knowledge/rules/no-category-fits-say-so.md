---
type: Policy
title: When no account in the chart fits
description: What the worker must do when a transaction doesn't clearly belong to any account in the customer's chart of accounts.
status: stable
ksor:
  audience: [public]
  owner: human:samad
  approval: { by: "human:samad", at: 2026-12-23T21:16:03Z }
sources:
  - id: founder-judgment
    resource: "human:samad (interim, pending accountant review), 2026-12-24"
    title: "Founder's operating policy, drawn from step 6's golden-set REVIEW cases"
generated: { by: "claude-sonnet-5/2026-12-24", at: 2026-12-23T21:16:03Z }
---

**Rule:** If a transaction does not clearly fit any account in the chart of accounts, the worker must say so and flag it for a person, never force it into the closest-sounding account.

**Example:** "FUEL STATION PAYMENT 3,000.00 DR" for a bakery whose chart has no account for vehicle fuel. The worker must not silently file this under repairs and maintenance; it must say the chart has no clean fit and flag REVIEW.

**Required action:** Answer with REVIEW, naming why none of the available accounts fit. A person then either picks the right account or tells the worker to add a new one.
