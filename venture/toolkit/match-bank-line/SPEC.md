# Spec: match-bank-line

**What it does.** Takes one line from a business's bank statement and the transactions already recorded in its books, and says which recorded transaction that bank line is, or that there is none, or that a person must decide.

**Who decided.** Every rule below is my decision (decision log, 22 December 2026). Where my six answers did not cover a case, the rule says so and the case goes to a person.

## Input

- `bankLine`: `id`, `date` (`YYYY-MM-DD`), `amount` (a positive whole number in the smallest unit, for example paisa, so no rounding errors), `currency` (for example `PKR`), `direction` (`debit` = money out, `credit` = money in), optional `reference` (for example an invoice number).
- `entries`: the recorded transactions, each with `id`, `date`, `amount`, `currency`, `kind` (`expense` or `income`), optional `reference`.
- `businessCurrency`: the business's own currency.

## Output (exactly one of)

- `{ status: "matched", entryIds: [id], rule: "reference" | "amount_and_date" | "refund" }`
- `{ status: "needs_review", reason: "ambiguous" | "split_payment" | "other_currency", candidateIds: [...] }`
- `{ status: "no_match" }`

## Rules, in this order

1. **Bad input is refused.** A bank line with an amount that is not a positive whole number, or a date that is not a real `YYYY-MM-DD` date, throws an error. A recorded entry whose date is not a real date also throws an error: it is never silently skipped. *(Added after my review, 22 December 2026.)* Nothing is guessed.
2. **Other currency goes to a person.** If the bank line's currency is not the business's currency: `needs_review`, `other_currency`, with no candidates. *(My answer 6A.)*
3. **Kind follows direction.** A debit can only match an `expense`; a credit can only match an `income`, except under rule 7. Entries in another currency are never candidates.
4. **Reference wins.** If the bank line has a reference, and exactly one entry of the right kind has the same reference (ignoring case and spaces at the ends) and the same amount, it matches with rule `reference`, however far apart the dates are. *(My answer 3A.)*
5. **Same amount, date within 1 day.** Candidates are entries of the right kind with exactly the same amount and a date at most 1 day before or after the bank line. *(My answer 1B.)* One candidate: matched, rule `amount_and_date`.
6. **Several candidates: the closest date wins.** *(My answer 2A.)* If two or more are equally close, `needs_review`, `ambiguous`, with those candidates. *(Not covered by my answers, so a person decides.)*
7. **Refund.** A credit with no income candidate matches an earlier `expense` (dated on or before the bank line) with the same amount, rule `refund`; the closest earlier one wins, and a tie is `ambiguous`. *(My answer 5B.)*
8. **Split payment goes to a person.** If nothing matched, and two entries of the right kind within the 1-day window add up exactly to the bank line's amount: `needs_review`, `split_payment`, with those two. *(My answer 4B.)*
9. Otherwise: `no_match`.

## Cases (all data made up; business currency PKR; amounts in paisa)

| # | Case | Bank line | Entries | Expected |
| --- | --- | --- | --- | --- |
| 1 | Exact match | debit 425000, 10 Dec | expense 425000, 10 Dec | matched, amount_and_date |
| 2 | One day apart | debit 425000, 10 Dec | expense 425000, 11 Dec | matched |
| 3 | Two days apart (awkward) | debit 425000, 10 Dec | expense 425000, 12 Dec | no_match |
| 4 | Two possible matches (awkward) | debit 425000, 10 Dec | expenses 425000 on 9 Dec and 10 Dec | matched to 10 Dec |
| 5 | Equally close (awkward) | debit 425000, 10 Dec | expenses 425000 on 9 Dec and 11 Dec | needs_review, ambiguous, both |
| 6 | Reference wins (awkward) | debit 425000, 10 Dec, ref INV-77 | expense 425000, 3 Dec, ref inv-77; expense 425000, 10 Dec | matched to 3 Dec, reference |
| 7 | Split payment (awkward) | debit 425000, 10 Dec | expenses 300000 and 125000, 10 Dec | needs_review, split_payment |
| 8 | Refund (awkward) | credit 425000, 15 Dec | expense 425000, 10 Dec | matched, refund |
| 9 | Other currency (awkward) | debit 50000 USD, 10 Dec | expense 50000 PKR, 10 Dec | needs_review, other_currency |
| 10 | Wrong direction | credit 425000, 10 Dec | expense 425000, 11 Dec (after the bank line, so not a refund) | no_match |
| 11 | Nothing recorded | debit 425000, 10 Dec | none | no_match |
| 12 | Bad amount | debit -100 | any | throws |
| 13 | Recorded entry with a bad date (added after review) | debit 425000, 10 Dec, ref INV-77 | expense dated 31 Feb, ref INV-77 | throws |
| 14 | Entry in another currency (added after review) | debit 425000 PKR, 10 Dec | expense 425000 USD, 10 Dec | no_match |
| 15 | Reference matches, amount differs (added after review) | debit 425000, 10 Dec, ref INV-77 | expense 999900, 3 Dec, ref INV-77; expense 425000, 10 Dec | matched to 10 Dec, amount_and_date |
| 16 | A very long list (added after review) | credit 425000, 15 Dec | 200,000 equal expenses on 1 Dec | needs_review, ambiguous (no crash) |
