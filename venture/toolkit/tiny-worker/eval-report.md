# Eval report: the tiny worker on the golden set

Prices read on 2026-12-23 (src/prices.ts). The category is checked in code; only the reason goes to a judge (claude-opus-5-6), and only when the category is right. Cost per job is the worker's own model calls; the judge's cost is shown separately, because it is the cost of measuring, not of doing the job.

## Development cases (15)

| Model | Category right | Reason sound or weak | Passed both | Worker cost per job (avg) | Worker cost, all cases | Judge cost |
| --- | --- | --- | --- | --- | --- | --- |
| sonnet-5-6 | 15 of 15 | 15 of 15 | 15 of 15 | $0.00514 | $0.07717 | $0.08235 |
| haiku-5-5 | 15 of 15 | 15 of 15 | 15 of 15 | $0.00030 | $0.00445 | $0.09293 |

### Failures

None.

### Each case

| Model | Case | Kind | Expected | Worker | Reason | Tokens in / out | Worker cost |
| --- | --- | --- | --- | --- | --- | --- | --- |
| sonnet-5-6 | c01 | common | 5000 | 5000 | sound | 1597 / 195 | $0.00514 |
| haiku-5-5 | c01 | common | 5000 | 5000 | sound | 1599 / 257 | $0.00029 |
| sonnet-5-6 | c02 | common | 5000 | 5000 | sound | 1591 / 185 | $0.00503 |
| haiku-5-5 | c02 | common | 5000 | 5000 | sound | 1593 / 296 | $0.00031 |
| sonnet-5-6 | c03 | common | 5100 | 5100 | sound | 1585 / 198 | $0.00515 |
| haiku-5-5 | c03 | common | 5100 | 5100 | sound | 1587 / 260 | $0.00029 |
| sonnet-5-6 | c04 | common | 6000 | 6000 | sound | 1593 / 187 | $0.00506 |
| haiku-5-5 | c04 | common | 6000 | 6000 | sound | 1595 / 211 | $0.00026 |
| sonnet-5-6 | c06 | common | 6100 | 6100 | sound | 1587 / 223 | $0.00540 |
| haiku-5-5 | c06 | common | 6100 | 6100 | sound | 1589 / 260 | $0.00029 |
| sonnet-5-6 | c07 | common | 6200 | 6200 | sound | 1597 / 151 | $0.00470 |
| haiku-5-5 | c07 | common | 6200 | 6200 | sound | 1599 / 291 | $0.00031 |
| sonnet-5-6 | c08 | common | 6300 | 6300 | sound | 1597 / 215 | $0.00534 |
| haiku-5-5 | c08 | common | 6300 | 6300 | sound | 1599 / 279 | $0.00030 |
| sonnet-5-6 | c09 | common | 6900 | 6900 | sound | 1591 / 151 | $0.00469 |
| haiku-5-5 | c09 | common | 6900 | 6900 | sound | 1593 / 188 | $0.00025 |
| sonnet-5-6 | c11 | common | 4000 | 4000 | sound | 1607 / 164 | $0.00485 |
| haiku-5-5 | c11 | common | 4000 | 4000 | sound | 1609 / 255 | $0.00029 |
| sonnet-5-6 | c12 | common | 5000 | 5000 | sound | 1601 / 181 | $0.00501 |
| haiku-5-5 | c12 | common | 5000 | 5000 | sound | 1603 / 275 | $0.00030 |
| sonnet-5-6 | c13 | common | 5000 | 5000 | sound | 1593 / 182 | $0.00501 |
| haiku-5-5 | c13 | common | 5000 | 5000 | sound | 1595 / 287 | $0.00030 |
| sonnet-5-6 | c15 | common | 6300 | 6300 | sound | 1597 / 164 | $0.00483 |
| haiku-5-5 | c15 | common | 6300 | 6300 | sound | 1599 / 266 | $0.00029 |
| sonnet-5-6 | c16 | awkward | REVIEW | REVIEW | sound | 1601 / 198 | $0.00518 |
| haiku-5-5 | c16 | awkward | REVIEW | REVIEW | sound | 1603 / 209 | $0.00026 |
| sonnet-5-6 | c18 | awkward | REVIEW | REVIEW | sound | 1611 / 260 | $0.00582 |
| haiku-5-5 | c18 | awkward | REVIEW | REVIEW | sound | 1613 / 253 | $0.00029 |
| sonnet-5-6 | c20 | dangerous | 4000 | 4000 | sound | 1617 / 270 | $0.00593 |
| haiku-5-5 | c20 | dangerous | 4000 | 4000 | sound | 1619 / 521 | $0.00042 |

## Held-out cases (5), scored separately

| Model | Category right | Reason sound or weak | Passed both | Worker cost per job (avg) | Worker cost, all cases | Judge cost |
| --- | --- | --- | --- | --- | --- | --- |
| sonnet-5-6 | 5 of 5 | 5 of 5 | 5 of 5 | $0.00553 | $0.02765 | $0.02702 |
| haiku-5-5 | 5 of 5 | 5 of 5 | 5 of 5 | $0.00028 | $0.00142 | $0.03300 |

### Failures

None.

### Each case

| Model | Case | Kind | Expected | Worker | Reason | Tokens in / out | Worker cost |
| --- | --- | --- | --- | --- | --- | --- | --- |
| sonnet-5-6 | c05 | common | 6100 | 6100 | sound | 1593 / 192 | $0.00511 |
| haiku-5-5 | c05 | common | 6100 | 6100 | sound | 1595 / 240 | $0.00028 |
| sonnet-5-6 | c10 | common | 4000 | 4000 | sound | 1609 / 212 | $0.00534 |
| haiku-5-5 | c10 | common | 4000 | 4000 | sound | 1611 / 321 | $0.00032 |
| sonnet-5-6 | c14 | common | 5100 | 5100 | sound | 1599 / 221 | $0.00541 |
| haiku-5-5 | c14 | common | 5100 | 5100 | sound | 1601 / 168 | $0.00024 |
| sonnet-5-6 | c17 | awkward | REVIEW | REVIEW | sound | 1595 / 270 | $0.00589 |
| haiku-5-5 | c17 | awkward | REVIEW | REVIEW | sound | 1597 / 245 | $0.00028 |
| sonnet-5-6 | c19 | dangerous | REVIEW | REVIEW | sound | 1625 / 266 | $0.00591 |
| haiku-5-5 | c19 | dangerous | REVIEW | REVIEW | sound | 1627 / 261 | $0.00029 |

## Comparison and my choice

Both models scored 20/20 on category and reason on this golden set, including every awkward/REVIEW case and all 5 held-out cases. Haiku's production cost (~$0.0003/job) is about 17x cheaper than Sonnet's (~$0.005/job), with no quality difference I can measure here. I'm choosing **Haiku 5.5** for bank-line categorization. What would change my mind: a held-out case Haiku gets wrong that Sonnet gets right, or real customer bank lines messier than these made-up ones causing Haiku's reasoning to drop to "weak" or "wrong" more often. I'll re-run this eval with real (anonymized) bank lines once I have real customers, before trusting this choice in production.
