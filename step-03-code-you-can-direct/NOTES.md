Done when: venture/toolkit/match-bank-line/ has my SPEC.md with at least six cases, the failing tests committed before any code, a match.ts that passes every test without a test being changed, and a REVIEW.md that names one real mistake or gap my review caught.

Route: On my own
Hours: in class 0 · at home 0.33 · with real people 0 · total 0.33

# Step 3 notes: Code You Can Direct

## What I did

I made the six decisions that define how Ledger Desk matches a bank line to a recorded transaction (date window 1 day; closest date wins; a matching reference wins; split payments and other currencies go to a person; a refund matches the earlier expense). My AI typed SPEC.md, the types and one failing test per case from my answers, and I committed the spec and the failing tests before any code existed. Then my AI wrote match.ts until all 12 tests passed without changing a test. My review found three gaps (REVIEW.md); I decided to fix all three, added tests 13 to 16, saw 13 and 16 fail, and now all 16 pass.

## How I know the tests came first

The commit `step-03: spec and failing tests` has SPEC.md, types.ts and match.test.ts but no match.ts; running the tests at that commit fails with "Cannot find module './match.js'".

## Dr. Gilsdorf rounds

Round 1: 8/10 (my AI's grade). Evidence: spec, tests-first commit and passing code were in place, but REVIEW.md had open findings and no decisions. Changed: decided all three findings, added four tests, updated rule 1 in SPEC.md.
Round 2: 9/10 (my AI's grade). Evidence: 16 of 16 tests pass, REVIEW.md names the mistake and my decisions, the decision log records every rule. Still missing for 10: a qualified bookkeeper has not checked the rules.

## What I would do differently

I would list bad input for every part of the input in the spec from the start, not only for the bank line: the review had to catch that recorded entries could have bad dates too.

## Practice

Practice: 10 of 10 (1 ✓, 2 ✓, 3 ✓, 4 ✓, 5 ✓, 6 ✓, 7 ✓, 8 ✓, 9 ✓, 10 ✓)
Missed: none

## Reflection

- What I learned: passing tests are not the finish line. The code passed all 12 of my tests and still did something my spec never asked for; only reading it against the spec with a checklist showed that.
- What was hard, and how I got past it: deciding rules for cases I had not thought about, like two entries equally close in date. I sent them to a person instead of guessing, because a wrong match corrupts the books.
- What I will learn next on my own: how Agent Skills let my AI do a task the same way every time (step 4).
