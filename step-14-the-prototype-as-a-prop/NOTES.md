Done when: `venture/docs/solution-concept.md` names the one core interaction, `venture/prototype/` runs the prop from its README on synthetic data only, `venture/evidence/prototype-sessions.md` records five real sessions (behaviour kept apart from opinion), and `solution-concept.md` has a new version with at least one change from watching.

Hours: in class 0 · at home 4 · total 4

# Step 14 notes: The Prototype as a Prop

## Predictions (before the five sessions)

- **M-01 (munshi):** Verify — will likely check the missing receipt against the register before accepting the AI suggestion.
- **M-02 (munshi):** Edit — may correct the suggested transaction details before proceeding.
- **M-03 (munshi):** Reject — may reject the suggestion if there is insufficient supporting evidence.
- **M-04 (munshi):** Verify — may seek confirmation from the owner before resolving the transaction.
- **O-01 (owner):** Accept — may accept the suggested resolution if the transaction details appear reasonable.

## Comparing predictions to actual behaviour

- **M-01:** Partial match. Predicted Verify; he accepted the AI suggestion, but only after informally checking the register/receipt himself outside the prototype's dedicated Verify flow — real behaviour didn't map cleanly onto one button.
- **M-02:** Can't compare. Predicted Edit; he kept the original suggestion unchanged and explored all four actions, but the facilitator didn't record his final confirmed action.
- **M-03:** Can't compare. Predicted Reject; he called it "the best option" and did not report rejecting it, but the final confirmed action is not recorded.
- **M-04:** Can't compare. Predicted Verify; he asked for it to be easier to use, but the final confirmed action is not recorded.
- **O-01:** Can't compare. Predicted Accept; positive feedback and task completion reported, but the final confirmed action is not recorded.

**Honest limitation:** only one of five sessions (M-01) gives a clean, specific comparison. For the other four, the facilitator recorded that the participant explored multiple actions and gave verbal feedback, but not which action they finally confirmed — so prediction-versus-actual can't be judged for them. This is itself a finding: general feedback ("maza aa gaya," "its a best option") is not a substitute for the specific action captured. The fix for later sessions: note or screenshot the final JSON result before ending the session, since each confirm overwrites the last.

## Practice questions

Practice: 10 of 10 (1 B, 2 C, 3 A, 4 C D, 5 B, 6 A, 7 D, 8 C, 9 A, 10 B)
Missed: none

## What I did

- Negotiated and named the one riskiest core interaction — munshi-led exception resolution with an AI-generated suggested resolution — deliberately combining adoption mechanics and the step-12-flagged AI-trust assumption into a single, observable interaction.
- Wrote `venture/docs/solution-concept.md` naming that interaction and why it's the riskiest.
- Built a synthetic-data-only HTML prototype in `venture/prototype/` (Accept/Edit/Reject/Verify on one made-up transaction), found and fixed a real textarea-capture bug through the founder's manual browser testing (my own browser automation tool couldn't connect all session).
- Recorded specific, falsifiable per-person predictions before any real session, after pushing back on a first draft that only restated the task.
- Refused to treat an AI agent, or a vague "they used it and want to continue" summary, as real session evidence; ran five real sessions (M-01 to M-04, O-01) and recorded each one's actual behaviour in `venture/evidence/prototype-sessions.md`.
- Found and honestly recorded a real evidence gap: 4 of 5 sessions' final confirmed action went unrecorded because each confirm silently overwrites the last in the prototype's JSON output.
- Compared predictions to actual behaviour, updated `solution-concept.md` with one concrete change driven by what was observed (M-01 verifying and accepting at once, rather than treating Verify as exclusive of the other three actions), and recorded both the comparison and the design-change decision in `venture/docs/decision-log.md`.

## What I would do differently

- Capture the final JSON result (screenshot or written note) at the end of every session, before moving to the next one, instead of relying on recall afterward.
- Give the facilitator a short fixed checklist of exactly what to record per session, so answers come back already in the template's shape instead of needing several rounds of clarification.

## Reflection

- What I learned: a prototype session's behavioural evidence is only as good as what's captured in the moment — enthusiasm and a completed task aren't the same as knowing which specific action someone took, and the difference matters most for the riskiest assumption (AI-trust).
- What was hard and how I got past it: four of five sessions came back without a clear final action; instead of guessing or quietly filling the gap, I recorded it honestly as "unknown" and fixed the process for next time.
- What I will learn next on my own: how to design a prototype's logging so the facilitator can't lose track of a participant's final decision, before step 17's architecture work makes similar logging choices for the real product.
