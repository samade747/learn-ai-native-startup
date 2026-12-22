---
name: business-or-personal
description: Decides whether one transaction from a small shop's bank statement, cash book or receipt is a business expense, the owner's personal spending (drawings), a mixed-use cost to split, or something to ask the owner about, citing the rule and its source. Use when Ledger Desk is categorizing a specific transaction or receipt and the question is whether it belongs in the business's books. Do not use for choosing which expense account a business cost goes to (that is the chart of accounts), for income or sales, for tax-return filing, or for general accounting questions that name no transaction.
---

# Business or personal?

Ledger Desk's expert method for one decision a bookkeeper makes many times a day. Each rule's mark says whether its source was checked: R2, R3, R4 and R6 were checked by the founder; R1 and R5 still need a qualified accountant.

## Output for each transaction

- **Decision:** `business`, `personal (drawings)`, `mixed (split)` or `ask the owner`.
- **Rule:** the rule number(s) below, and the source.
- **Why:** one or two sentences.
- **Ask:** the one question for the owner, if the decision is `mixed` or `ask the owner`.

Never guess an owner's intention. When the evidence doesn't settle it, the answer is `ask the owner`.

## Rules

**R1. The shop's books hold only the shop's transactions.** The business is treated as separate from its owner, so the owner's household spending is not a business cost, even when paid from the shop's account.
*Source:* IASB Conceptual Framework for Financial Reporting (2018), paragraphs 3.10 to 3.14 (the reporting entity and its boundary). These paragraphs define the entity and its boundary but do not mention an owner's personal spending, so they only partly support this rule; R2 (paragraph 4.69) carries most of it. *Mark: partly supported; a qualified accountant must confirm.*

**R2. Money or stock the owner takes for themselves is drawings, not an expense.** It reduces the owner's equity; it is not a cost of running the shop.
*Source:* IASB Conceptual Framework (2018), paragraph 4.69: expenses exclude distributions to holders of equity claims. *Mark: AI expert, verified against Conceptual Framework 4.69 (checked by the founder, 22 December 2026).*

**R3. For tax, a cost counts only if it was incurred wholly and exclusively for the business.**
*Source:* Pakistan Income Tax Ordinance 2001, section 20(1). *Mark: AI expert, verified against ITO 2001 s. 20(1), FBR text amended up to 30 June 2022 (checked by the founder, 22 December 2026).*

**R4. Personal or domestic spending is not deductible.**
*Source:* Pakistan Income Tax Ordinance 2001, section 21(h): "any personal expenditures incurred by the person" are not deductible. *Mark: AI expert, verified against ITO 2001 s. 21(h), FBR text amended up to 30 June 2022 (checked by the founder, 22 December 2026).*

**R5. A cost used both for the shop and at home is split by a reasonable business share, agreed with the owner and written down.** Ledger Desk never picks the share itself.
*Source:* none found yet: this is professional judgment, following from R3. *Mark: judgment, a qualified accountant must confirm.*

**R6. No evidence, no business expense.** A cost with no receipt, invoice or bank record showing what it was for goes to the owner as a question. So does cash taken out of the shop's account (for example at an ATM) with no stated purpose: never assume it was for home or for the shop. *(Added 22 December 2026, my decision after test 2.)*
*Source:* Pakistan Income Tax Ordinance 2001, section 174 (records). *Mark: AI expert, verified against ITO 2001 s. 174, FBR text amended up to 30 June 2022 (checked by the founder, 22 December 2026).*

## Five worked examples (all made up)

1. **PKR 42,500 to a fabric supplier from the shop's bank account, with an invoice.** Decision: `business`. Rules R1 and R3: stock bought to sell, with evidence.
2. **PKR 18,000 school fees paid from the shop's account.** Decision: `personal (drawings)`. Rules R1, R2 and R4: a household cost, so it is recorded as the owner's drawings, not an expense.
3. **The owner takes three suits from stock for a family wedding.** Decision: `personal (drawings)`, at cost price. Rule R2. Ask: "What did these three suits cost you?"
4. **PKR 2,400 mobile phone bill; the phone takes WhatsApp orders and family calls.** Decision: `mixed (split)`. Rule R5. Ask: "Roughly what share of this phone's use is for the shop?"
5. **"Petrol 3,000", cash, no receipt.** Decision: `ask the owner`. Rules R6 and R5: no evidence, and a vehicle is often used for both. Ask: "Was this for shop deliveries or purchases, and is there a receipt?"

## Limits

- Tax rules differ by country and change: these sources are for shops in Pakistan, checked by the founder on the date in `NOTES.md`.
- A qualified accountant reviews this skill before a customer relies on it.
