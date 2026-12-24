# Review contract, v1

What a reviewer checks in the worker's bookkeeping output before a customer relies on it, what they sign, and what happens when they reject it. Built from the 20 approved rules in `venture/ksor/knowledge/rules/`.

## What is checked

**Pass-or-fail (any failure means the entry is rejected, not adjusted):**
- The category chosen exists in the customer's own chart of accounts (`category-selection-from-chart-of-accounts`).
- No entry was auto-categorized without a confirmed precedent (`confidence-threshold-for-automatic-categorization`).
- Every large or unusual transaction (size or unfamiliar payee) was flagged for review, never auto-categorized (`large-or-unusual-transaction-review`).
- Every transaction with no supporting document is marked "unverified," not presented as confirmed (`missing-documentation-flagging`).
- A likely duplicate was flagged, not silently recorded twice (`duplicate-transaction-detection`).
- A refund, return or inter-account transfer was recorded against the right account, not as new income/expense (`returns-and-refunds`, `inter-account-transfers-not-expenses`).
- Every entry carries its audit trail: source, reasoning, and who decided (`audit-trail-requirement`).
- Any correction kept the original entry, marked superseded, not silently overwritten (`correction-history-requirement`).

**Judgment (the reviewer applies professional discretion, not a fixed rule):**
- Whether a borderline transaction is a business expense or the owner's personal spending (`business-vs-personal-expense`, `owner-drawings-flagging`).
- Whether an ambiguous vendor name's confirmed category still fits a new, similar-looking transaction (`ambiguous-vendor-name-handling`).
- Whether the timing of a sale or purchase recognition is correct for that customer's specific situation (`sales-recording`, `purchase-recording`, `inventory-valuation-method`).
- Whether a month meets all four closing conditions well enough to sign off (`month-end-closing-criteria`, `reconciliation-against-bank-statement`).

## What the reviewer signs

Before a month's books are released to a customer, the reviewer signs a statement that: every pass-or-fail check above passed; every judgment item was examined and resolved; and the books are, to the best of their professional judgment, an accurate record of the business's transactions for that month.

## What happens when the reviewer rejects the work

The month is **not** closed or released. The reviewer records which check failed or which judgment item is unresolved, in the entry's own audit trail. The worker (or founder) corrects the specific entries named, and the reviewer re-checks only those entries before signing again — not the whole month from scratch, unless the reviewer says the failure calls the whole month into question.

## Who signs, today and later

**Today:** No qualified accountant is committed yet. I, the founder, sign v1 as an interim measure, using the AI-expert route (every rule behind this contract was verified against a named source before I approved it — see `venture/ksor/knowledge/rules/`).

**Who must sign before a customer relies on this output:** a qualified accountant — either a committed accountant partner, a paid review by a qualified professional, or the customer's own professional at the first pilot — must review and re-sign this contract (and the 20 rules behind it) before any real customer's books are released on the strength of it.

---

**Signed (v1, interim):** `human:samad` (founder, AI-expert-route approver, not a qualified accountant) — 2026-12-24
