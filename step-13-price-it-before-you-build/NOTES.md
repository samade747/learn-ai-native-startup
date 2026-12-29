Done when: `venture/toolkit/cost-model/` has `model.ts` and passing tests, and `venture/docs/first-price.md` sets a first price per result from what interviewees spend today, with Contribution I, every assumption labelled measured/quoted/guessed, and the line that matters most.

Hours: in class 0 · at home 8 · total 8

# Step 13 notes: Price It Before You Build

## What I did

- Named the real figure missing from the existing interviews (a monthly munshi/accountant payment) and asked for it before using any number in the cost model; added it to INT-01.md and INT-02.md as new Confirmed points, each with a real quote.
- Negotiated the job breakdown (6 work items: collect, categorize, match, chase exceptions, close books, month-end report) and the monthly quantities (300 transactions, 10 exceptions, 60 minutes review — all explicitly labelled guessed) directly with my co-founder.
- Built `venture/toolkit/cost-model/` test-first: wrote `SPEC.md`, then `model.test.ts` (8 cases), then `model.ts` until all 8 tests passed and `tsc --noEmit` was clean.
- Ran the model for one typical customer/month and wrote `venture/docs/first-price.md`: every input labelled measured/quoted/guessed, a first price of PKR 60,000/month (guessed, unvalidated) anchored between INT-01's PKR 90,000/month (full accountant) and INT-02's PKR 30,000/month (part-time munshi), Contribution I ≈ PKR 59,136, a sensitivity table, and the finding that the price itself — not any cost line — is the line that matters most.
- Role-played the price negotiation with my co-founder as a skeptical buyer; the buyer's strongest pushback was "why PKR 60,000 and not PKR 35,000–40,000, closer to my part-time munshi's PKR 30,000" — a gap I recorded honestly rather than papering over.
- Recorded two decisions in `venture/docs/decision-log.md`: the pricing/go-to-market decision (keep PKR 60,000 as a test price, validate via a limited trial) and the open, unresolved pricing gap the buyer role-play surfaced.

## What I would do differently

- Ask interviewees for a specific payment figure during the original interview, instead of having to go back and add it after the fact.
- Pin down sooner how much value Ledger Desk adds over a part-time munshi specifically, since that comparison turned out to matter more for pricing than the full-accountant comparison did.

## Practice questions

Practice: 11/11. Missed: none (Domain 7, Unit Economics, Pricing and Growth — 7.1 and 7.2).

## Reflection

- What I learned: a cost model's unit economics can look great while the real risk — whether anyone will pay the price at all — stays completely untested; the two are separate questions.
- What was hard and how I got past it: picking PKR 60,000 felt arbitrary once my co-founder pushed on it as a buyer; I got past it by recording the gap honestly in the decision log instead of inventing a justification.
- What I will learn next on my own: how to design a short trial that actually measures willingness to pay, not just perceived usefulness, before step 14's prototype.
