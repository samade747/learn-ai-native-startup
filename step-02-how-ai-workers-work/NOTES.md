Done when: venture/toolkit/tiny-worker/ runs one tool in a loop that stops on the model's answer, at five turns or at five cents; one real run's trace.json (tokens and cost per call, no key) is committed; the tests pass from recorded answers with no key, including the turn-cap test; and I can explain the six words in my own words.

Route: On my own
Hours: in class 0 · at home 1.5 · with real people 0 · total 1.5

# Step 2 notes: How AI Workers Work

## What I did

I built a tiny AI Worker for Ledger Desk in `venture/toolkit/tiny-worker/`. It has one tool, `lookupCategories`, which returns a made-up bakery's chart of accounts, and a loop that sends the task, runs the tool when the model asks, sends the result back, and stops on the model's answer, after five turns, or when the run passes five cents. Every call's tokens, cost and time go into `trace.json`. The tests replay recorded answers, so they need no key and cost nothing.

## Set-up

- Console workspace for this academy: created, with a monthly spending limit of US$5.
- Key: only in `venture/toolkit/tiny-worker/.env`, which is git-ignored. I pasted it myself; it never went into a chat.

## My one real run

- Task: "Suggest a category for the bank line 'METRO FLOUR SUPPLY 4,250.00 DR' and say why."
- Model: claude-haiku-5-5 (Claude Haiku 5.5)
- Calls: 2. Turn 1: the model asked for `lookupCategories({"businessType":"bakery"})` (573 in, 54 out, $0.00008). Turn 2: it read the result and answered (878 in, 173 out, $0.00017).
- Stopped because: answer (`end_turn`), well inside the 5-turn and 5-cent caps.
- Total cost: $0.00026
- Answer in one line: account 5000, Cost of goods: flour, sugar and ingredients, because METRO FLOUR SUPPLY looks like a flour supplier; it said an accountant should review it if the payment was for something else.
- What I noticed: input tokens grew from 573 to 878 because the whole conversation, including the tool result, is sent again on every call.

## Tests

- `npm test`: 5 passed, with no key and no network (the fifth replays my real run from `test/fixtures/recorded-run.json`).
- `trace.json` and `recorded-run.json` checked: no key in either; `.env` is git-ignored.
- Turn-cap test: a fake model that asks for the tool forever stops after 5 calls with `turn_cap`.

## The six words, in my own words

- **Model:** the AI brain (for example Claude). It reads text and writes text back; it doesn't run anything itself.
- **Token:** a small piece of a word. The model reads and writes in tokens, and I pay for every one, in and out.
- **Tool:** a function in my code that the model can ask for by name. My code decides whether and how it runs. For Ledger Desk: `lookupCategories`.
- **Agent loop:** my code sending the task, running the tools the model asks for, sending the results back, and repeating until the model answers or a cap stops it.
- **MCP server:** a standard way to offer tools to any AI app (Claude, ChatGPT and others), so the same tools work everywhere instead of being built for one app.
- **AI Worker:** an agent loop with tools, limits and records that does a real job for a customer, like Ledger Desk keeping a shop's books, with a person approving what matters.

## Dr. Gilsdorf rounds

Round 1: 8/10 (my AI's grade). Evidence: the worker, the real run, its trace, the 5 tests and the practice score are all recorded with real numbers; the six words are still a draft, not yet in my own words, and the spending limit is missing. Changed: filled the real run, the tests and the practice score.
Round 2: 9/10 (my AI's grade). Evidence: I read the six words and confirmed them, and added the US$5 limit and my hours; everything the checklist asks for is now recorded. Changed: removed the draft marker, added the limit and hours. Still missing for 10: the six words written fully in my own phrasing.

## What I would do differently

I would add API credits in the Console before the first real run: my first run failed with "credit balance is too low". I would also look at trace.json before reading the answer, because the tokens and stop reasons show what the loop really did.

## Practice

Practice: 11 of 11 (1 ✓, 2 ✓, 3 ✓, 4 ✓, 5 ✓, 6 ✓, 7 ✓, 8 ✓, 9 ✓, 10 ✓, 11 ✓)
Missed: none

## Reflection

- What I learned: the model never runs anything itself. It asks for a tool, my code runs it and sends the result back, and my code, not the model, decides when to stop and how much it may spend.
- What was hard, and how I got past it: the first real run failed because my API account had no credits. I read the error, added credits in the Console, and the second run worked for $0.00026.
- What I will learn next on my own: how to write a clear spec and failure tests so my AI builds exactly what I asked (step 3).
