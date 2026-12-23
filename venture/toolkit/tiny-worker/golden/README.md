# The golden set

`cases.jsonl` holds twenty made-up bank lines for the made-up bakery (no real business, person or bank). Fifteen are common, three are awkward and two would be costly to get wrong. Five are `held_out: true`: they are never looked at while improving the worker, and are scored separately.

**The `expected` field is filled by the founder and the expert, never by an AI.** Each expected answer is one of the bakery's account codes (4000, 5000, 5100, 6000, 6100, 6200, 6300, 6900) or `REVIEW`, meaning the worker should not pick a category and must send the line to a person (for example, money whose purpose the chart of accounts can't tell).

Fix the expected answers before the first run, and don't change them after seeing the worker's output.
