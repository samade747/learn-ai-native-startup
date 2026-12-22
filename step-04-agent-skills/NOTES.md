Done when: venture/skills/ has a founder skill (interview-debrief) and an expert skill (business-or-personal), each with SKILL.md and TESTS.md; every expert rule has an example and a source I checked myself; each skill loads for its three test inputs and not for its look-alike; and TESTS.md records one miss and the description I rewrote.

Route: On my own
Hours: in class 0 · at home 0.5 · with real people 0 · total 0.5

# Step 4 notes: Agent Skills

## What I did

I built two skills in `venture/skills/` and copied them into `.claude/skills/` and `.agents/skills/` so Claude Code and Codex find them:
- `interview-debrief` (founder skill): turns anonymized interview notes into confirmed, challenged and surprised, with short quotes, how strong each point is (did, said, guess) and what to ask next time. It refuses notes with names or contact details.
- `business-or-personal` (expert skill): decides whether a shop's transaction is a business cost, the owner's drawings, a mixed cost to split, or a question for the owner, with six rules, five worked examples and a source for each rule.

## The expert skill: no human expert yet

I have no qualified accountant yet, so I interviewed my AI as the expert, under the academy's four rules. I opened each source myself:

| Rule | Source | My check (date) | Mark now |
| --- | --- | --- | --- |
| R1 | IASB Conceptual Framework (2018), 3.10 to 3.14 | not yet | partly supported: defines the reporting entity, says nothing about owner's spending; accountant must confirm |
| R2 | IASB Conceptual Framework (2018), 4.69 | 22 Dec 2026 | AI expert, verified against the source |
| R3 | Income Tax Ordinance 2001, s. 20(1) | 22 Dec 2026 | AI expert, verified against the source |
| R4 | Income Tax Ordinance 2001, s. 21(h) | 22 Dec 2026 | AI expert, verified against the source |
| R5 | judgment, no source | not a source | judgment, accountant must confirm |
| R6 | Income Tax Ordinance 2001, s. 174 | 22 Dec 2026 | AI expert, verified against the source |

I opened the sources myself on 22 December 2026 (the Income Tax Ordinance 2001 is FBR's text amended up to 30 June 2022) and they support R2, R3, R4 and R6. R1's source only partly supports it, and R5 is judgment: both need a qualified accountant.

A qualified accountant must still check this skill before a customer relies on it.

## Tests

Results are in each skill's `TESTS.md`. Each test ran in a fresh Claude Code session on my computer.
- Round 1 (8 tests): the right skill loaded 7 times out of 8. **Miss:** interview-debrief didn't load for notes with a phone number, because its old description told Claude not to use it for such notes. **Misuse:** business-or-personal guessed `drawings` for ATM cash with no purpose.
- What I changed: rewrote the interview-debrief description, and widened rule R6 (my decision: cash with no stated purpose goes to the owner as a question). I also replaced the business-or-personal test cases with new ones, because the first three were copies of the skill's own worked examples.
- Round 2: the miss, the look-alike and the misuse all behaved correctly.

## Dr. Gilsdorf rounds

Round 1: 7/10 (my AI's grade). Evidence: both skills and tests existed, but one skill was missed, one rule gave a wrong decision, and the business-or-personal tests copied the skill's own examples. Changed: new description, wider R6, new test cases.
Round 2: 8.5/10 (my AI's grade). Evidence: all tests behave in round 2, and R1's weak source is marked honestly. Still missing for 10: an accountant's review of R1 and R5.

## What I would do differently

I would write test cases that are different from the skill's worked examples from the start: tests that copy the examples only prove the skill loads, not that it handles new cases. And I would read every "do not use" line in a description as a possible cause of a miss.

## Practice

Practice: 10 of 11 (1 ✓, 2 ✓, 3 ✓, 4 ✓, 5 ✓, 6 ✓, 7 ✓, 8 ✗, 9 ✓, 10 ✓, 11 ✓)
Missed: 8 (Domain 4, 4.2 How AI Workers, Skills and MCP Work: the order is write, expert check, test, fix the description; re-read Key concepts)

## Reflection

- What I learned: most skill failures are description failures. One sentence in my description sent the exact case the skill was built for away from it.
- What was hard, and how I got past it: deciding an expert rule without an expert. When the skill guessed "drawings" for unexplained cash, I chose the rule that never guesses the owner's intention, and marked it for an accountant to confirm.
- What I will learn next on my own: how the cloud pieces (Workers, a database) fit together (step 5), and where to find a qualified accountant to review my rules.
