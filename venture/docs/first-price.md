# First price (step 13)

Computed by `venture/toolkit/cost-model/model.ts` for one typical customer: a 1-outlet clothing shop, one month of books.

## The job, quantified

From `venture/toolkit/cost-model/SPEC.md` and the decision log (2026-12-29):

| Work item | Quantity | Label |
| --- | --- | --- |
| Transactions categorized | 300/month | **Guessed** — no interview measured a real transaction count yet |
| Exceptions chased (missing receipts/entries/mismatches) | 10/month | **Guessed** — INT-01 and INT-02 confirm real exception incidents happen, but neither establishes a monthly count |
| Owner/munshi review and approval | 60 minutes/month | **Guessed** — no interview measured total review time |
| Tokens per categorization call | 1,600 in / 250 out | **Measured** — step 6's eval report, `claude-haiku-5-5` |
| Tokens per exception-drafting call | 900 in / 150 out | **Guessed** — no exception-drafting prompt exists yet to measure |
| Tokens per month-end report call | 2,000 in / 400 out | **Guessed** — no report-drafting prompt exists yet to measure |
| Reviewer hourly cost | $3/hour | **Guessed** — not quoted by any interview |
| Model prices (`claude-haiku-5-5`) | $0.10 in / $0.50 out per million tokens | **Measured** — Anthropic's list price, read 2026-12-23, same as `venture/toolkit/tiny-worker` |
| PKR/USD exchange rate used below | 1 USD ≈ PKR 280 | **Guessed** — not checked against a live rate; used only to express the model's USD output in PKR for this document |

## Cost per job

```
modelCost = $0.08755
reviewCost = $3.00
totalCost = $3.09  (≈ PKR 864)
```

Model cost is almost nothing next to review cost; review cost is almost nothing next to any plausible price. That already tells us something, before we even set a price.

## The first price

**Anchors (existing bookkeeping costs, not willingness-to-pay for Ledger Desk):**

- INT-01's owner pays his accountant a fixed **PKR 90,000 a month** for a full, daily-visit bookkeeping relationship — **quoted, did-strength** evidence. This is a broader job than Ledger Desk's (the accountant keeps the whole register; Ledger Desk categorizes, matches and chases exceptions, with the munshi still reviewing and approving).
- INT-02's munshi is paid **PKR 30,000 a month for part-time work, about 2 hours a day** — **quoted, did-strength** evidence. This is a narrower, lower-commitment arrangement than INT-01's.

Both figures describe what interviewees currently pay or are paid for *existing* bookkeeping labor — they are not evidence that anyone would pay Ledger Desk anything, at any price, for an AI-assisted service. The step's own discipline (did vs. said) applies here too: a past payment for a different job is not a stated willingness to pay for this one. These two anchors do show that the market's existing price for bookkeeping labor already spans at least PKR 30,000–90,000/month depending on scope and time commitment, which is useful context for picking a number to test, nothing more.

**First price: PKR 60,000/month — guessed, unvalidated.** It sits between the two anchors, deliberately below the PKR 90,000 full-service anchor "to make switching easy" (the reasoning the step's own practice question 3 names) and above the PKR 30,000 part-time-munshi anchor, since Ledger Desk's job (categorize, match, chase exceptions, with the munshi still reviewing) is more automated than a part-time munshi's manual work but narrower than a full accountant's. This is a price to test, not a confirmed one — no interview has stated what anyone would actually pay for Ledger Desk itself.

## Contribution I, one customer, one month

```
Contribution I = PKR 60,000 - PKR 864 ≈ PKR 59,136  (≈ $211)
```

This margin is implausibly large relative to the cost model — which is itself the finding this step exists to produce, not a reason to celebrate. See "The line that matters most" below.

## Sensitivity: each assumption changed by half and by double

| Assumption | Half | Base | Double | Contribution swing |
| --- | --- | --- | --- | --- |
| Categorized items/month (300) | totalCost ≈ PKR 852 | PKR 864 | totalCost ≈ PKR 889 | ≈ PKR 37 — negligible |
| Exceptions/month (10) | totalCost ≈ PKR 862 | PKR 864 | totalCost ≈ PKR 867 | ≈ PKR 5 — negligible |
| Review minutes/month (60) | totalCost ≈ PKR 444 | PKR 864 | totalCost ≈ PKR 1,705 | ≈ PKR 1,261 — small next to the price |
| **Price (PKR 60,000)** | PKR 30,000 | PKR 60,000 | PKR 120,000 | **± PKR 30,000 — the whole swing** |

## The line that matters most

**It's the price itself, not any cost line.** Every cost-side assumption — transaction volume, exception count, even review minutes doubled — moves the contribution by a few hundred to about a thousand rupees out of a ~60,000 rupee price. The unit economics aren't the risk here; **whether owners will actually pay anything close to this price for this specific, narrower job is.** That's a demand question, not a cost question, and this step's cost model can't answer it — only real willingness-to-pay can.

**The question for the next interview (or, better, the AI-bookkeeping demo already decided in the 2026-12-29 decision log):** not "would you pay for this" in the abstract, but a concrete number tied to the actual narrower job — "if this tool only categorizes and flags exceptions, and your munshi still does the final review, what would you actually pay for that each month, compared to what you pay today — PKR 90,000 for a full accountant, or PKR 30,000 for a part-time munshi?" — and watch whether they name a real number or stall, the same did-vs-said discipline used throughout step 12.
