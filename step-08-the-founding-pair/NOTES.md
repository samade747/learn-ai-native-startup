Done when: `venture/docs/founders.md` says who owns what, how decisions and disagreements are settled, and the time commitment; `venture/ksor/` holds twenty rules, each with an anonymized example and a source, approved by a person (not Claude) and all admitted by `ksor build`; `venture/docs/review-contract.md` v1 is signed, naming who must sign before a customer relies on the worker's output.

Hours: in class 0 · at home 0.5 · with real people 0 · total 0.5

# Step 8 notes: The Founding Pair

## What I did

- Confirmed I'm solo, no committed expert yet, 3-4 hours/day; wrote `venture/docs/founders.md`: today I own everything, a future (planned: remote) accountant would own the rules and sign-off, disagreements on a rule are settled against a primary source, not seniority.
- Scaffolded `venture/ksor/` with `npx @panaversity/ksor@latest init ksor`, ran the intake interview to replace the generic KSoR-about-itself scope with Ledger Desk's real one: the record is authoritative only for the bookkeeping/accounting rules the AI Worker follows, explicitly not founder bio, tech stack, business strategy, tax/legal advice, or anything a licensed professional alone should answer.
- Drafted 20 rules in `knowledge/rules/`, covering business-vs-personal spending, categorization, sales/purchases/returns/transfers, missing/ambiguous/duplicate records, when to flag REVIEW, evidence requirements, reconciliation, audit trails and month-end closing. 6 cite real sources I researched (Pakistan's Income Tax Ordinance 2001 §174(3), Sales Tax Act 1990 §23 + FBR Tier-1 rules, IFRS for SMEs §§13 and 23); 14 are my own documented operating judgment, since no law governs them directly.
- Reviewed and approved all 20 myself (`human:samad`, interim AI-expert-route approver, explicitly not a qualified accountant) with `npx ksor approve`. `ksor build` now admits 20 of 20, nothing left in draft.
- Deleted the 5 generic starter documents (they described KSoR itself, not Ledger Desk) and removed `ksor-starter/0.0.78` from the approval authorities — nothing in the record is approved by a tool anymore.
- Tested the governance policy directly: an approval attempt from an unauthorized actor (`human:someone-else`) was refused by `ksor build` with `ksor-approver-unauthorised`, confirming the authority check is real, not just documented.
- Wrote and signed `venture/docs/review-contract.md` v1, built from the 20 rules: pass-or-fail checks, judgment checks, what a reviewer signs, what happens on rejection, and who must review and re-sign before a real customer relies on it.

## What I would do differently

Resolve the IFRS-for-SMEs adoption discrepancy (sales-recording, inventory-valuation-method) before drafting rules that depend on it, rather than noting it as an open caveat afterward. A quick message to ICAP or a working accountant could likely settle whether Pakistan's 2015 notification is actually in force, instead of leaving two rules citing a source I'm not fully sure applies.

## Practice

Practice: 10 of 10 (1 D, 2 C, 3 A, 4 B C, 5 A, 6 B, 7 D, 8 A, 9 B, 10 D)
Missed: none

## Reflection

- What I learned: A knowledge record only protects anything if its authority is enforced, not just documented. Testing an unauthorized approval attempt and watching `ksor build` actually refuse it (not just assume good behavior) made the "nobody but the approving role can approve" rule feel real instead of theoretical.
- What was hard, and how I got past it: Drawing the record's boundary correctly. My first instinct was to make it cover everything about the business — tech stack, resume, roadmap — because more knowledge felt safer. I got past it by understanding that a record authoritative for everything can't tell an agent when to say "I don't know," which is the opposite of what I actually need.
- What I will learn next on my own: How to actually verify the IFRS-for-SMEs adoption question directly with ICAP or a working Pakistani accountant, since my own research left it genuinely unresolved.

## What this step asks

- Write `founders.md`: who owns what, how we decide, how we settle disagreements, time commitment.
- Since I'm a solo founder with no accountant yet (step 7, test 8), I use the AI-expert route: Claude plays the domain expert, I verify every rule against a primary source myself before approving it, and I am the approval authority in `venture/ksor/` until a real accountant joins.
- Capture 20 bookkeeping rules in `venture/ksor/`, each with an anonymized example and a source, approved only by me after checking the source.
- Write and sign `review-contract.md` v1, naming who must sign before a customer relies on the worker's output.

## Dr. Gilsdorf grades

| Area | Grade | Evidence |
| --- | --- | --- |
| Governance rail compliance (no approval by Claude, unauthorized approvers refused) | 10/10 | `npx ksor approve` was always run by me approving as `human:samad`, never recorded by Claude; a test approval from `human:someone-else` was refused with `ksor-approver-unauthorised`. |
| Record scope (an edge, not a general wiki) | 10/10 | `instance.md` names the 7 topic areas it covers and lists 8+ categories it explicitly declines, after an early draft tried to cover the founder's resume, tech stack and business roadmap and was narrowed before being written. |
| Source honesty | 9/10 | 6 of 20 rules cite real researched sources; 2 of those (`sales-recording`, `inventory-valuation-method`) carry an explicit, unresolved caveat (conflicting signals on Pakistan's IFRS-for-SMEs adoption date) rather than a confident citation. Gap: this discrepancy is still open and needs a qualified accountant to resolve, not fully my fault to grade down further, but it is a real loose end. |
| Completeness (20/20 admitted, 0 drafts, starters replaced) | 10/10 | `npx ksor build`: "20 document(s), 20 approved and current for everyone," no documents held back; the 5 generic starter documents were deleted and `ksor-starter/0.0.78` removed from `approval_authorities`. |
| Review contract quality (built from the actual approved rules, not invented separately) | 9.5/10 | Every pass-or-fail and judgment item in `review-contract.md` cites the specific rule document it comes from. Minor gap: it hasn't yet been tested against a real piece of worker output, since no real pilot exists yet. |
