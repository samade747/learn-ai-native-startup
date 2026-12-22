Done when: venture/toolkit/match-bank-line/ has my SPEC.md with at least six cases, the failing tests committed before any code, a match.ts that passes every test without a test being changed, and a REVIEW.md that names one real mistake or gap my review caught.

Route: On my own
Hours: in class 0 · at home ___ · with real people 0 · total ___

# Step 3 notes: Code You Can Direct

## What I did

I made the six decisions that define how Ledger Desk matches a bank line to a recorded transaction (date window 1 day; closest date wins; a matching reference wins; split payments and other currencies go to a person; a refund matches the earlier expense). My AI typed SPEC.md, the types and one failing test per case from my answers, and I committed the spec and the failing tests before any code existed.

## How I know the tests came first

The commit `step-03: spec and failing tests` has SPEC.md, types.ts and match.test.ts but no match.ts; running the tests at that commit fails with "Cannot find module './match.js'".

## Dr. Gilsdorf rounds

Round 1: __/10. Evidence: ___. Changed: ___

## What I would do differently

___

## Practice

Practice: __ of __
Missed: ___

## Reflection

- What I learned:
- What was hard, and how I got past it:
- What I will learn next on my own:
