# Vertical decision (draft — finalized at the Idea gate, step 15)

## 1. The body of work

Recording and categorizing daily expenses and sales for independent retail shops that still keep manual registers, and closing their books every month — replacing the munshi's manual entry, not the owner's final review.

## 2. The eight tests

_Scored as we go: 0 (fails), 1 (unclear — with the question a later step must answer), 2 (passes — with evidence)._

| # | Test | Score | Evidence / open question |
| --- | --- | --- | --- |
| 1 | One body of work, not an industry | 2 | A specific, repeatable workflow (record, categorize, reconcile, close monthly) for one kind of buyer, not an industry like "retail" or "accounting." |
| 2 | Recurs often enough to matter | 1 | Daily sales/expenses and a monthly close are naturally recurring, but frequency, time spent, and real pain haven't been verified with owners. **Open question (step 12):** interview 5 independent shop owners on their daily/monthly bookkeeping routine and how much it actually costs them. |
| 3 | Costs the buyer real time or money today | 1 | Munshi labor, time, and correction cost from manual errors are a plausible real cost, but no verified figures yet. **Open question (step 12):** establish actual bookkeeping spend, hours, and error-related cost from real owners. |
| 4 | A buyer with a budget can say yes without a committee | 1 | Owner-managed shops plausibly give the owner purchasing authority, but munshi influence on the decision and the owner's actual willingness to pay are unverified. **Open question (step 12):** identify the real budget holder and purchasing process. |
| 5 | Can reach at least twenty buyers in a month | 1 | Named channels: local shopkeeper WhatsApp groups, trade/market associations, supplier networks, referrals from accountants or munshis. Not yet validated. **Open question (step 9/12):** build a 20-owner prospect list, contact all 20 within 30 days, measure response and the best-performing channel. |
| 6 | A person can check the output | 2 | Every entry can be checked against original invoices, receipts, registers and bank records; a person reviews, corrects and approves before anything is final. AI has no final authority over the books. |
| 7 | Can get the data needed, with the rights to use it | 1 | Needed data (registers, invoices, receipts, expenses, possibly bank statements) is plausibly reachable from owners with authorization, but no actual records or owner consent obtained yet. **Open question (step 12):** get explicit permission and sample documents from at least 2 owners, and confirm data-use, privacy, storage and retention terms. |
| 8 | A committed domain expert is on the team (required; 0 stops the vertical) | 1 | No qualified accountant committed yet. Using the academy's AI-as-domain-expert route: interview AI for the accounting rules, verify every important rule against a primary source (official accounting standards, applicable law, regulator guidance — never another AI, blog or forum), record each as "AI expert, verified against [source], checked by me," and keep documented rules with their sources. **Named route to a signature:** before the first paying pilot, engage a qualified accountant in Karachi to review the rules, validate the workflow, and establish a professional review and sign-off process. This is a validation plan, not proof of expertise — the vertical stays conditional on this being honored. |

## 3. The beachhead

**Independent clothing and garment shops in Karachi**, reached through a small number of munshis/accountants who already serve several clothing retailers each.

**Why this is narrow enough to win first:** Clothing shops have recurring sales, purchases, expenses and supplier transactions needing regular bookkeeping — one retail category narrows both the workflow and the customer segment to validate. Munshis and accountants become distribution partners rather than competitors (echoing section 5's answer): they operate the AI-assisted system, review extracted transactions, and approve records before the owner relies on them, which turns the biggest resistance risk (a munshi who feels replaced) into a channel.

**What I don't have yet, honestly:** confirmed access to twenty clothing-shop owners, or an actual relationship with any munshi/accountant. A trade/market association (candidate B) stays a possible secondary channel, but no relationship is confirmed there either.

**Named follow-up (steps 9-12):** identify ten independent clothing shops in Karachi and three munshis/accountants serving this category; interview them on bookkeeping problems, access to financial records, willingness to pilot, and potential referral partnerships. First paying customers get chosen by actual access and willingness to pay, not by this hypothesis.

## 4. Work or software

**Decision: sell finished work** — an AI-assisted bookkeeping service, not self-service software.

AI Workers do the repetitive extraction and categorization; a munshi/accountant reviews and approves; the owner retains final control over the records. The value proposition is organized, review-ready monthly books delivered reliably, not another tool a customer has to learn and operate.

**What would change my mind:** if pilot customers and munshis show a strong preference for self-service software, can reliably get good results on their own, and are more willing to pay for a subscription than for a managed outcome.

**Limitation, stated honestly:** I haven't yet proven customers will pay for a managed service, or that it can be delivered economically. Willingness to pay, accuracy, operating cost, and the professional-review requirement (test 8) all need validating before this is a committed scale decision.

## 5. Claude's case against, and my answer

**Claude's five objections, most serious first:**

1. **The buyer isn't the person in pain.** The munshi does the manual entry today, but the owner holds the budget — and may not value saving a munshi's time if the munshi is cheap or family.
2. **Trust, not speed, is the actual bottleneck.** An AI touching money and trust at the same time is a harder sell than an AI marketing tool, even to an owner open to new tools elsewhere.
3. **Munshis will resist, and often gatekeep the owner relationship.** A munshi who feels replaced may actively discourage adoption.
4. **"Accurate enough for a monthly close" is a high, unforgiving bar.** One wrong categorization discovered at tax time can destroy trust permanently, with no graceful partial credit.
5. **This is a volume-low, touch-high business to reach at scale.** Small manual shops have no shared software, marketplace or digital trail — test 5 may be the hardest test, not an afterthought.

**My answer:**

My biggest concern is #2 (trust), with #1 and #3 closely connected to it. My answer, as my own honest assessment:

- **I would not sell this as an AI replacing the munshi or the owner's judgment.** I'd sell it as an AI-*assisted* bookkeeping service: the owner retains control, every transaction has an explanation, uncertain transactions are flagged for human review (never silently guessed), original invoices and receipts stay accessible, and the owner can approve or correct every entry. Nothing changes the books without a human step.
- **The munshi becomes the operator, not the target of replacement.** The munshi sends invoice photos over chat, the AI extracts and suggests a category, the munshi reviews and approves, and the owner gets the organized report. This turns the munshi into a reason to adopt, not a source of resistance.
- **I'm not claiming 100% accuracy.** The system needs a real safety mechanism: confidence thresholds, flagging uncertain entries for a person, duplicate/reconciliation checks, and an auditable correction history. It should know when it doesn't know.
- **I don't yet have evidence that owners will pay**, only a theory of why they should. Tests 3, 4 and 5 below are scored 1, not 2, until I have real interviews (step 12) and a real pilot (step 26) to back them.
- **The real test I'd insist on before building more:** will a real owner pay for continued use *after seeing actual results*, not after hearing the pitch. That's the difference between a demo and a business, and it's exactly what steps 9–15 exist to find out.

## 6. The entry route

**The four PPP questions** (for the systems independent clothing shops in Karachi are expected to run):

1. **API maturity:** No (provisional) — these shops are expected to rely on manual registers, Excel, and munshi-maintained records, not established bookkeeping software.
2. **Marketplace presence:** No (provisional) — no dominant accounting platform or marketplace identified among this beachhead.
3. **Fragmentation:** No (provisional) — the expected workflow is paper registers, spreadsheets, invoices, receipts and possibly WhatsApp, not several competing software systems.
4. **AI applicability:** Yes — transaction extraction, categorization, reconciliation and monthly closing are recurring, structured, human-reviewable work an AI Worker can do.

**Decision: native first.** Build the bookkeeping database and workflow on Neon/Postgres; WhatsApp is an input channel for invoices/receipts, with the database as the source of truth.

**Named follow-up:** interview 5 independent clothing-shop owners in Karachi to verify actual bookkeeping methods, software usage, WhatsApp workflows and willingness to adopt a new system.

**What would change my mind:** if interviews show a meaningful number of target customers already use an accounting application, I'd reconsider a piggyback integration with that system instead.
