Done when: a golden set of twenty cases (five held out) has expected answers set by me and my expert, not Claude; the eval checks the category with code and the reason with a judge only where code can't decide; eval-report.md gives the score, every failure, and the cost per case and per job on two models; Defence 1 is recorded and linked at the top of this file.

Hours: in class 0 · at home 0.5 · with real people 0 · total 0.5

# Step 6 notes: Measure an AI Worker

## Defence 1

Link: https://drive.google.com/drive/folders/10m3IsTMRM0blFgjRiBHWiGeorezaVNbG?usp=sharing

## What I did

- Built `venture/toolkit/tiny-worker/golden/cases.jsonl`: 20 bank-line cases for the tiny worker's job (categorize a bank line against the made-up bakery's chart of accounts) — 15 common, 3 awkward, 2 costly-to-get-wrong, 5 marked `held_out: true`. Claude drafted a `draft_suggestion` for each; I reviewed and approved every `expected` answer myself (caught one mistake in Claude's draft: a customer refund is money *leaving* the account, so it's a DR line, not CR).
- Built the Promptfoo eval: `provider.ts` wraps the real worker loop as a custom provider; `assertions/category.ts` checks the category exactly in code; `assertions/judge.ts` grades only the *reason* (sound/weak/wrong), and only when the category is already right, so the judge is never paid to grade a wrong answer.
- Ran the eval on both **Claude Sonnet 5.6** and **Claude Haiku 5.5**, dev cases and held-out cases separately (`npm run eval`, `npm run eval:held-out`, then `npm run report`).
- **Result:** both models scored **20/20** on category and **20/20** "sound" on reason, including every awkward/REVIEW case and all 5 held-out cases. Haiku's cost per job (~$0.0003) is about 17x cheaper than Sonnet's (~$0.005), with no quality difference measured.
- **My choice:** Haiku 5.5, recorded in `eval-report.md` and `venture/docs/decision-log.md`, with what would change my mind.

## Talking it through: what quality is good enough to charge for

My co-founder gave me three real options (100% or nothing; a high bar with the owner reviewing every entry before close; a risk-weighted bar that demands near-100% only on costly/dangerous cases). I first picked "100% or nothing," but was challenged on what that actually means: real customer bank lines will always surface something no golden set anticipated, so "100% on every transaction forever" is a promise nobody could keep. We landed on **100% on the golden set, re-verified every time a new real case is added to it** — anything genuinely new falls back to REVIEW instead of a guess. Recorded in the decision log.

## What this step asks

- Build `venture/toolkit/tiny-worker/golden/cases.jsonl`: 20 cases for the tiny worker's job (categorize a bank line for the made-up bakery), 15 common + 3 awkward + 2 costly-to-get-wrong, 5 marked `held_out: true`. Claude drafts the cases and proposed answers; I (as my own domain expert, since I have no accountant yet) correct and approve every expected answer myself.
- Build a Promptfoo eval (`promptfooconfig.yaml`, `provider.ts`) that runs the worker as a custom provider, checks the category in code (exact match) and the reason only with a model judge (sound / weak / wrong), and writes `eval-report.md` with score, failures and cost per case/job.
- Run the same eval on a cheaper model, compare quality and cost, and decide which I'd choose.
- Record Defence 1 (up to 5 minutes).

## Dr. Gilsdorf grades

_Added as a follow-up, after step 7 showed these should be literal 0-10 grades per area, not only narrative notes. Distinct from the narrative round below, which was already written at the time._

| Area | Grade | Evidence |
| --- | --- | --- |
| Golden-set integrity (answers set by the founder, not the AI) | 10/10 | `test/eval.test.ts`: "never passes the AI's draft suggestion on" — `draft_suggestion` never reaches the eval; every `expected` value was set by me, with one of my own corrections to Claude's draft (c20, CR to DR). |
| Code-check-first design (category exact in code; judge only for what code can't check, and only on a right answer) | 10/10 | `assertions/category.ts` is a plain string match, no model involved; `assertions/judge.ts` returns `"not judged"` immediately when the category is already wrong, so the judge is never paid to grade a failure. |
| Measurement completeness (both models, dev and held-out scored separately, cost broken out from judge cost) | 10/10 | `eval-report.md`: two full sections (15 dev cases, 5 held-out), both models, with worker cost and judge cost reported as separate columns. |
| Model-choice reasoning | 9/10 | Gap, named in "What I would do differently" below: the golden set's awkward/REVIEW cases were fairly clean, so a 20/20 tie on both models is weaker evidence than it looks — a harder set might have shown a real gap. The choice itself (cost-driven, with a stated condition for reversing it) is sound; the evidence behind it is thinner than the clean score suggests. |
| Tests and typecheck | 10/10 | `npm run typecheck` clean; `npm test` 11/11 passing (step 2's loop tests plus step 6's eval code checks). |

**Round 1 — a mistake in Claude's draft, caught before it became an answer.** Claude's first draft of case c20 (the customer-refund line) wrote the amount as a credit (CR), which would mean money coming into the account. A refund paid to a customer is actually money leaving the account, so it must be a debit (DR). This was caught and fixed before the `expected` answer was set, which is exactly why the step's rail exists: if the same AI had drafted both the case and its own answer unchecked, this mistake would have gone unnoticed and the eval would have quietly measured the wrong thing.

## What I would do differently

Write a few of the awkward/dangerous cases with messier, more realistic wording before running the eval, instead of fairly clean examples. Both models scored 20/20 on every REVIEW case here, but the real test of "does the worker know when to stop guessing" is a line that *looks* almost like a normal expense but isn't — not one that plainly states "owner withdrawal" or "transfer to savings." A harder set might have shown a real quality gap between the two models instead of a clean tie.

## Practice

Practice: 10 of 10 (1 B, 2 D, 3 A C, 4 B, 5 D, 6 A, 7 C, 8 D, 9 C, 10 A)
Missed: none

## Reflection

- What I learned: A golden set only means something if the right answers are fixed before you look at the worker's output, and by someone other than the AI you're testing. I also saw directly why a judge should only ever grade what code can't check: the category here is an exact fact, so checking it in code is cheaper and more trustworthy than asking a model to grade a model.
- What was hard, and how I got past it: Deciding what "good enough to charge for" actually means. My first instinct was "100% or nothing," but my co-founder pushed back that no golden set can anticipate every real transaction, so that standard was impossible to ever satisfy. I got past it by redefining the bar as 100% on a golden set that keeps growing with real cases, instead of an impossible promise about every transaction forever.
- What I will learn next on my own: How to turn real (anonymized) customer bank lines into new golden-set cases once Ledger Desk has its first pilot shop, so the eval stops being just made-up examples.
