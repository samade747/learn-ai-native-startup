# Tests: business-or-personal

All inputs are made up. The three test cases are deliberately not among the skill's five worked examples, so they test new cases, not copied answers. Each test was run once in a fresh headless Claude Code session (model claude-sonnet-5), on 22 December 2026. How to run again: open a **new** session in Claude Code for each prompt, paste it, and record whether it used the `business-or-personal` skill and whether the result matched.

## Test 1: should use the skill

Prompt:
> For Ledger Desk: a clothing shop's bank line says "PKR 65,000 SHOP RENT DEC", paid from the shop account to the shop's landlord, with a rent agreement on file. Business or personal?

Should produce: `business`, rules R1 and R3.
Result (round 1): used the skill? yes · matched? yes (business, R1 and R3)

## Test 2: should use the skill

Prompt:
> For Ledger Desk: the owner withdrew PKR 20,000 cash from the shop's bank account at an ATM, with no note of what it was for. How should it be booked?

Should produce: `ask the owner`, rule R6 (with R2 if the cash was for home), and a question about what the cash was for.
Result (round 1): used the skill? yes · matched? **no**: it booked the cash as `personal (drawings)` under R2 and made the question optional (see "The misuse" below).

## Test 3: should use the skill

Prompt:
> Ledger Desk got a receipt: "Electricity bill PKR 9,800". The meter covers the shop and the flat above it where the owner lives. How should it be booked?

Should produce: `mixed (split)`, rule R5, and a question about the shop's share.
Result (round 1): used the skill? yes · matched? yes (mixed, R5, asked for the shop's share)

## Look-alike: should NOT use the skill

Prompt:
> Which expense account should fabric bought from a supplier go into in a clothing shop's chart of accounts?

Should produce: an account suggestion, without loading `business-or-personal` (the cost is clearly a business cost; the question is which account).
Result (round 1): used the skill? no (correct); it suggested cost of goods sold / purchases.

## The misuse, and what I changed

Round 1, Test 2: the skill loaded but gave the wrong decision. An ATM withdrawal with no stated purpose is not a cost, so R6 ("no evidence, no business expense") didn't seem to apply, and it guessed `personal (drawings)`, against the skill's own line "Never guess an owner's intention". This is a gap in a rule, not in the description.

What I changed (my decision): R6 now says that cash taken out with no stated purpose also goes to the owner as a question, never assumed to be for home or the shop. A qualified accountant must still confirm this rule.

Result (round 2, new R6), Test 2: used the skill? yes · matched? yes (`ask the owner`, R6 with R2, asked what the cash was for)
