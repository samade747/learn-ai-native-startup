# Spec: cost-model

**What it does.** Computes the cost of one Ledger Desk job — one shop's monthly books, collected, categorized, reconciled and closed — from its parts, and the contribution at a given price.

**Who decided.** The job breakdown and quantities below are my decision (decision log, 2026-12-29), after reading `venture/docs/problem.md` and my interview files (`venture/evidence/interviews/`).

## The job: one month of books for one 1-outlet clothing shop

Six work items, from `venture/docs/decision-log.md`'s step 13 entry:

1. **Collect records** — plain code/intake, no model cost.
2. **Categorize transactions** — a model call per transaction (sales + expenses). Uses the step 6 eval report's measured tokens for Claude Haiku 5.5.
3. **Cash/bank matching** — plain code (`match-bank-line`, step 3), optional per shop, no model cost.
4. **Chase exceptions** — missing receipts, missing entries, mismatches. A model call per exception to draft the question, then a person resolves it.
5. **Close monthly books** — plain code (totals, balances), no model cost.
6. **Prepare the month-end report** — a model call to draft the summary, reviewed by a person before it goes out.

Owner/munshi review and approval is one combined review-minutes line, not a separate paid bookkeeping job (decision log, step 13).

## Input

- `modelWork`: a list of `{ name, itemsPerJob, tokensInPerItem, tokensOutPerItem, model }` — one entry per work item that calls a model.
- `review`: `{ minutesPerJob, hourlyCost }` — combined owner/munshi review time and its cost per hour, one currency throughout (USD, to match the step 6 prices; `first-price.md` converts to PKR for the customer-facing price).
- A price per job, for `contribution`.

## Output

- `jobCost(config)`: `{ modelCost, reviewCost, totalCost }`, each a non-negative number.
- `contribution(config, pricePerJob)`: `pricePerJob - totalCost`, which is negative when the job costs more than it's priced.

## Rules

1. **An unpriced model throws.** `jobCost` never guesses a model's price; an entry naming a model not in `PRICES` throws, the same rule `match-bank-line` and the tiny worker's `callCost` use.
2. **Model cost is the sum of every work item's own cost**, each computed from its own `itemsPerJob`, token counts and model price — never averaged across items of different kinds.
3. **Review cost is minutes converted to hours, times the hourly rate.** Zero minutes is a valid job (no review needed) and costs $0.
4. **Total cost is model cost plus review cost.** There is no separate "runtime" line in this job: every work item is either a model call (its tokens are the only running cost) or plain code (negligible compute cost, not modeled).
5. **Contribution is price minus total cost**, and can be negative — a negative contribution is not an error, it's the finding step 13 exists to surface.

## Cases (all data made up for the test; `PRICES` is the real, measured step 6 price for `claude-haiku-5-5`)

| # | Case | Work | Expected |
| --- | --- | --- | --- |
| 1 | One work item, known tokens | 10 items, 1600 in / 250 out each, `claude-haiku-5-5` | modelCost matches hand-worked sum |
| 2 | Two work items | categorize (300 items) + exceptions (10 items), both `claude-haiku-5-5` | modelCost is the sum of both lines |
| 3 | Review cost only | 0 model work, 60 minutes at $20/hour | reviewCost = $20, modelCost = $0 |
| 4 | Full job | categorize + exceptions + review, as in `first-price.md`'s base case | totalCost = modelCost + reviewCost |
| 5 | Contribution below cost | totalCost $10, price $8 | contribution = -$2 |
| 6 | Contribution above cost | totalCost $3.50, price $8 | contribution = $4.50 |
| 7 | Unpriced model throws | a work item naming `"claude-opus-9000"` | throws |
| 8 | Changing one assumption changes only its own line | double `itemsPerJob` on one work item | only that item's modelCost doubles; the others and reviewCost are unchanged |
