# Solution concept (step 14)

## The solution, in one paragraph

Ledger Desk is an AI-powered bookkeeping assistant for independent clothing shops in Karachi. It collects a shop's sales, expenses, purchase records and receipts, categorizes transactions, and identifies missing information and mismatches. It gives the munshi a clear list of unresolved transactions, each with an AI-generated suggested resolution. The munshi gets clarification from the owner where needed, updates the system once (no duplicate entry), and the transaction resolves. Ledger Desk then prepares the monthly books and financial report, which the owner reviews and approves.

## The one core interaction

**Munshi-led exception resolution with an AI-generated suggested resolution, owner clarification, and final approval.**

Example workflow:

1. Ledger Desk detects a missing purchase receipt or an unclear transaction.
2. The munshi gets an alert with the transaction and an AI-generated suggested resolution (not just a bare flag).
3. The munshi either accepts the suggestion as-is, edits or rejects it, or independently verifies it against the register, receipt, or owner.
4. If clarification is needed, the munshi asks the owner.
5. The answer is recorded once (no duplicate entry), and the transaction resolves, ready for the monthly close.

## Why this is the riskiest interaction

- INT-02: resolving a missing receipt took the munshi about 30 minutes extra.
- INT-02: an earlier accounting app was abandoned over double entry and difficulty learning it.
- An owner-munshi information-sharing gap is an emerging hypothesis (INT-08, INT-10, step 12 decision log).
- Step 12's decision log named owner/munshi trust in AI-generated entries as the riskiest, still-untested assumption (#1) — only verbal, never observed.

This single interaction is deliberately designed to test both at once: whether the munshi will actually use the system without creating duplicate work (adoption mechanics), and whether the munshi trusts an AI-generated suggested resolution enough to accept it, or instead edits, rejects or independently re-verifies it (the AI-trust assumption). The prop will record what the munshi actually does with the suggestion — not what they say about trusting AI — since a verbal "I'd trust it" is exactly the weak signal step 12 already ruled out.

## Revised after five real sessions

Five real sessions (`venture/evidence/prototype-sessions.md`) changed one part of the core interaction:

**Change:** The interaction should not force a single exclusive choice among Accept/Edit/Reject/Verify as separate, final buttons. M-01 verified informally (checking the register himself) and then accepted — doing both at once, not one or the other. Several other participants explored multiple actions before settling on one, which the prototype's single-confirm-per-panel design made easy to lose track of (the facilitator couldn't tell which action was final in 4 of 5 sessions, since each confirm silently overwrote the last). Real munshi behaviour is closer to "check, then decide" than "pick exactly one of four isolated paths." The next version of this interaction should let a munshi verify and accept (or verify and edit) in one recorded step, rather than treating Verify as mutually exclusive with the other three.

This is a design change driven by observed behaviour, not by what participants said — the verbal feedback ("must be easy to use," "must integrate with apps") was consistent but generic across participants and didn't by itself point to any specific change; the exploratory, multi-action behaviour did.

## What the prop leaves out on purpose

- No sign-in, no database, no real shop data — synthetic transactions and receipts only.
- No owner-facing phone interface yet — this prop is about the munshi's exception-resolution screen.
- No actual monthly close/report generation — the prop stops once the exception resolves.
- No real AI model call for the suggested resolution unless needed for believability — a plausible, pre-written suggestion is enough to provoke real behaviour.
