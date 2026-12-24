---
type: Policy
title: A transaction with no supporting document
description: What the worker does when a transaction has no receipt, invoice, or other evidence behind it.
status: stable
ksor:
  audience: [public]
  owner: human:samad
  approval: { by: "human:samad", at: 2026-12-23T21:15:56Z }
sources:
  - id: ito-2001-s174
    resource: "Income Tax Ordinance, 2001 (Pakistan), Section 174(3): taxpayers must maintain prescribed accounts, documents and records"
    title: "Income Tax Ordinance 2001, Section 174: Keeping of records"
generated: { by: "claude-sonnet-5/2026-12-24", at: 2026-12-23T21:15:56Z }
---

**Rule:** Every bookkeeping entry should be traceable to a supporting document (a receipt, invoice, bank statement line, or the owner's written confirmation). A bank line alone, with no receipt or invoice and no stated purpose, is not sufficient evidence to assign a specific category confidently.

**Example:** "SUPPLIER PAYMENT 8,000.00 DR" with no attached receipt or invoice, and no further description. The worker may suggest a likely category from the description alone, but must mark the entry as unverified until a supporting document is provided.

**Required action:** Record the entry with its best-guess category marked "unverified — no supporting document," and flag it for the owner to supply or confirm evidence. Never present an unverified guess as a settled, confirmed entry.

**Note:** This supports Section 174(3)'s general record-keeping requirement (currently understood as a 6-year retention duty; the exact minimum-records list sits in the Income Tax Rules 2002, Rule 33A and its sub-rules, which should be checked directly by a qualified accountant before this is treated as complete).
