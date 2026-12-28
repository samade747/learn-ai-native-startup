# Problem hypothesis (draft — sharpened over several rounds)

## Version 1 (written by hand, before any AI input)

1. **Who:** Independent clothing and garment shop owners in Karachi who manage daily sales, purchases, expenses, and supplier transactions without a reliable, up-to-date bookkeeping process.
2. **How often:** The problem occurs throughout daily operations, as transactions accumulate, and becomes particularly difficult during weekly and monthly bookkeeping and reconciliation.
3. **How badly:** Our initial hypothesis is that owners or their munshis spend several hours each month collecting receipts, entering transactions, correcting records, reconciling accounts, and preparing financial reports. The actual time and financial impact still need to be measured through customer interviews.
4. **What they do today:** They may rely on paper registers, Excel spreadsheets, physical receipts, WhatsApp messages, and manual assistance from munshis or accountants. These existing workflows need validation through real shop-owner interviews.

**Grade (could a stranger test it and prove it wrong?): 3/10.** Every part is honest about what's still unknown, which is good instinct — but as written, nothing here is a claim a stranger could confirm or deny from their own recent experience. Each part describes a category of possible answers rather than committing to one testable claim.

**What's vague, part by part:**

- **Who:** "Without a reliable, up-to-date bookkeeping process" is a judgment call, not something a stranger could confirm about themselves. It also doesn't say how big these shops are (1 outlet? 3? any size?).
- **How often:** "Throughout daily operations" and "particularly difficult during weekly and monthly" describes a pattern, not a frequency anyone could check against their own calendar.
- **How badly:** "Several hours" is a guess at a range, not a number an owner could confirm or deny ("yes, about that much" / "no, way less").
- **What they do today:** Four different possible tools (paper, Excel, receipts, WhatsApp) plus two possible helpers (munshi, accountant) listed as options — a testable statement commits to what's actually most common, not a list of possibilities.

## Version 2

Independent clothing shops in Karachi operating 1-3 outlets struggle to maintain reliable daily bookkeeping, leaving owners unable to confidently identify their actual monthly profit, expenses, and outstanding supplier payments without waiting for their munshi to reconcile records. The problem occurs daily as sales, purchases, expenses, cash movements, and supplier transactions accumulate across shop operations. Owners and their bookkeeping staff spend an estimated 20 hours per month manually collecting receipts, recording transactions, correcting entries, reconciling accounts, and preparing financial reports. Most rely on paper registers, WhatsApp messages, and manual munshi bookkeeping rather than a consistently maintained digital accounting system.

**What changed:** Who now has a concrete size (1-3 outlets) and a testable symptom (can't say current profit/expenses/payables until the munshi finishes reconciling, rather than "unreliable"). How badly now has a number (20 hours/month) instead of a range. What they do today picks one specific combination (paper + WhatsApp + munshi) instead of listing every possible tool.

**Grade: 7/10.** Big improvement — three of the four parts are now things a real owner could confirm or deny. "How often" is still describing transactions, not the pain: of course sales happen daily in any shop; what matters is *when the owner actually notices or feels the problem* (is it daily frustration, or only at month-end when the numbers don't add up?).

**Founder's answer:** it's daily frustration — owners don't know where they stand on any given day, not only at month-end.

## Version 3

Independent clothing shop owners in Karachi operating 1-3 outlets don't know their current profit, expenses or outstanding supplier payments on any given day — only the munshi, after manual reconciliation, can say. Bookkeeping friction is intermittent rather than necessarily daily: it becomes noticeable when records are incomplete, fragmented across channels (register, WhatsApp, physical receipts), or require manual reconciliation. The time burden varies by business and incident; interviews identified additional checking and reconciliation work, but the current evidence does not establish a reliable monthly average. Most rely on paper registers, WhatsApp messages and manual munshi bookkeeping rather than a consistently maintained digital system.

**What changed:** "How often" now names the actual pain (daily uncertainty about where things stand, not just a transaction count), and ties it directly to the stated cause (waiting on manual reconciliation).

**Grade: 9/10.** Every part now names something a specific owner could confirm or deny about their own recent experience: do they know today's profit without asking the munshi; did they spend around 20 hours last month on this; do they use paper/WhatsApp/a munshi rather than software. The remaining softness is "an estimated 20 hours" — it's a real number now, but it's still my guess, not evidence; that's exactly what step 12's interviews exist to check.

**Updated after step 12's first 10 interviews (2026-12-29):** the "daily uncertainty" framing and the "20 hours a month" figure in the paragraph above were both revised. Owner interviews (`INT-01`, `INT-03`, `INT-04`) described checking weekly or at month-end, not daily frustration, and reported far less time than 20 hours/month. Neither claim held up, so the paragraph now says "intermittent" friction and states plainly that a reliable monthly average isn't established yet, rather than replacing one unverified number with another. See `venture/docs/decision-log.md`, 2026-12-29, and `venture/evidence/interviews/synthesis-1.md` / `synthesis-2.md`.

## The three riskiest assumptions

Chosen from every assumption in this statement, `venture/docs/vertical-decision.md` and the expert's rules in `venture/ksor/knowledge/rules/`. These three would end the idea if false; the rest (the 20-hours figure, that owners pay for help today) matter but wouldn't by themselves kill the vertical.

### 1. Owners will trust an AI-assisted system with their books and money

**What would have to be true:** Owners let an AI touch transaction-level financial data and actually rely on what it produces, not merely tolerate it as a gimmick their munshi plays with. This is the biggest objection from `vertical-decision.md` §5 (Claude's case against, objection #2): trust, not speed, is the real bottleneck.

**Interview question (about the last time, never the future):** "Tell me about the last time you let someone other than yourself or your regular munshi handle part of your shop's money or records — what happened, and how did you decide to let them?"

**If false:** Never put the AI owner-facing. Keep it strictly behind the munshi as an assistant the munshi operates and the owner only sees the finished, munshi-approved result — never ask the owner to trust the AI directly.

### 2. Munshis will adopt the system as reviewers, not resist it as a replacement

**What would have to be true:** Munshis approached about this actually agree to operate and review within the workflow, rather than refuse, stall or quietly discourage the owner. This is objection #3 from `vertical-decision.md` §5, and it underpins the whole beachhead and distribution strategy in §3.

**Interview question (about the last time, never the future):** "Tell me about the last time a new tool, app or process was introduced into how you keep a shop's books — what did you do, and what made you accept or push back on it?"

**If false:** Drop munshis as the distribution channel and look for a different path to owners (a trade association, direct outreach, or an owner-first product munshis never touch).

### 3. I can reach real shop owners at all

**What would have to be true:** At least one of the munshis/accountants I commit to approaching this month actually introduces a real shop owner — not verbal interest, an actual introduction. This is test 5 from `vertical-decision.md` §2, already flagged in `decision-log.md`'s row for step 7 as one of my two weakest assumptions.

**Interview question:** this one isn't answered by a question; it's answered by the action itself — whether an approached munshi introduces an owner within the month, matching the commitment already recorded in the decision log.

**If false:** If none of the 3 munshis I approach introduces even one owner, reconsider the beachhead and look for a different acquisition channel before building anything further.

## The case against

**Claude's devil's-advocate argument, made against this problem statement specifically (not just the vertical):**

1. **"Daily uncertainty" may be a founder's framing, not an owner's.** An owner who has run their shop for years with a munshi may not experience not-knowing-today's-profit as a daily frustration at all — they may have made peace with checking in monthly, and only this statement's author finds that intolerable.
2. **20 hours/month is a suspiciously round number with no source.** It reads as a plausible guess shaped to make the pain sound large enough to justify a product, not a number anyone has reported.
3. **"What they do today" names three things (paper, WhatsApp, munshi) as if they're a single broken workflow, when in practice a long-serving munshi relationship may already work well enough that owners feel no urgency to change it** — the real competition isn't bad tools, it's a trusted relationship that already exists.
4. **The problem is stated from the owner's side, but the munshi is the one who would actually operate any new system** — a problem statement that never asks what the munshi wants, fears, or loses is only half a problem statement.

**What I changed because of it:** Nothing in the written statement changes — every part of it is still the same testable claim I will bring to real owners in step 12. What changes is what I will listen for: I will treat "I don't think about it daily, only at month-end" as a disproof of the "daily uncertainty" framing, not something to explain away, and I will ask every owner interview whether their munshi relationship already feels reliable enough that they see no reason to change it. I'm adding a parallel munshi-side interview question (above, assumption #2) specifically because the statement said nothing about what the munshi experiences — that's the gap I'm not willing to leave unaddressed going into step 12.

**What I chose not to change, and why:** I'm keeping the 20-hours figure as written, labeled clearly as my guess rather than evidence (as version 3 already says) — rounding it down to something vaguer wouldn't make it more honest, it would just make it less testable. The interviews exist precisely to replace this guess with a real number.

## Emerging hypothesis from step 12's first 10 interviews (not a confirmed problem)

**The owner as an uncoordinated second bookkeeper:** in two unrelated businesses (`INT-08`, a grocery/general-store munshi, and `INT-10`, a boutique/custom-stitching munshi), the owner personally received a customer payment and didn't reliably pass that information to the munshi, creating a stale "pending" record and a real risk of asking the customer to pay twice. Neither interview was asked about this directly — it came up unprompted in both.

**Why this stays a hypothesis, not a confirmed problem:** only 2 of 10 interviews surfaced it, and neither tested it as a repeating pattern (how often it happens, how much time it costs, whether it causes an actual financial mistake versus just an awkward moment). Two independent, unprompted mentions is a real signal worth tracking, not proof it's common or costly enough to design around yet.

**What would confirm it:** more interviews, especially clothing-beachhead ones, describing the same owner-bypasses-munshi pattern, with a concrete frequency and a real financial consequence (not just an awkward moment).

**What would drop it:** if it turns out to be rare, or specific to businesses where the owner handles sales personally (unlike the stated beachhead, where a munshi visits daily specifically to centralize this).

See `venture/docs/decision-log.md`, 2026-12-29, for the decision to investigate this in the next discovery round before treating it as a confirmed problem.

## Provisional adjustment to assumption #2 (munshi adoption), from the same 10 interviews

Of 4 munshis interviewed (`INT-02`, `INT-07`, `INT-08`, `INT-10`), only 1 (`INT-02`) showed any fear of being replaced, and even then it didn't become resistance. 3 of 4 pointed instead to simplicity of learning and avoiding duplicate work as what would make or break adoption. This is a meaningful signal against `vertical-decision.md` §5's framing of replacement-fear as the top munshi-side objection, but 4 munshis is still thin evidence. Until more munshis are interviewed (prioritizing the clothing beachhead), treat replacement-fear as a secondary concern and learning-difficulty/duplicate-work as the primary one to design around — provisionally, not as a rewrite of assumption #2 itself.