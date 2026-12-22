# Review: match.ts against SPEC.md

All 12 tests passed on the first run of match.ts, and `git diff` from the commit `step-03: spec and failing tests` shows those 12 tests unchanged. Tests 13 to 16 were added after this review, by my decision below.

## The checklist

| Check | Answer |
| --- | --- |
| Does the code do only what the spec says? | Mostly. Each rule is in the spec's order (comments name the rule). But it quietly skips any recorded entry whose date is not a real date: the spec says nothing about bad entries, so this is behaviour the spec never asked for (finding 1). |
| Did Claude change a test to make it pass? | No. match.test.ts is the same as in the committed spec-and-tests commit. |
| Is any case in the spec untested? | Yes, two rules have no test: rule 3's "entries in another currency are never candidates", and rule 4's "same amount" (a matching reference with a different amount must not match by reference) (finding 2). |
| Empty input, a wrong type or a huge list? | Empty entries: `no_match` (tested). Wrong type in the bank line: refused (tested). A huge list: the closest-date step uses `Math.min(...list)`, which crashes with a RangeError on a list of roughly 130,000 or more candidates (checked in Node), for example years of same-amount expenses in a refund search (finding 3). |
| Anything I can't explain? | None left after reading each rule's comment against the spec. |

## Findings

1. **A recorded entry with a bad date is silently skipped, but can still match by reference.** If an entry's date is `"2026-02-31"`, the date rules ignore it, yet rule 4 still matches it by reference. The spec should say what happens to bad entries.
2. **Two spec rules have no test**: another-currency entries are never candidates (rule 3), and a reference with a different amount does not match by reference (rule 4).
3. **A very long list can crash it**: `Math.min(...candidates)` fails past about 130,000 candidates.

## The mistake my review caught

Finding 1: the code added behaviour the spec never asked for (silently dropping entries with bad dates) while still letting one of them match by reference. The tests didn't catch it because no test has a bad entry.

## What I decided

1. Finding 1: a recorded entry with a bad date now throws an error (rule 1 in SPEC.md updated; test 13). I chose this over skipping it everywhere, because a guess in the books is worse than a stop.
2. Finding 2: added tests 14 and 15 for the two untested rules. Both passed at once: the code was right, only untested.
3. Finding 3: replaced `Math.min(...list)` with a loop; test 16 runs 200,000 entries without a crash.

Tests 13 and 16 failed before the fix and pass after it; all 16 pass now.
