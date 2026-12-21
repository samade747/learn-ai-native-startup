Done when: venture/ has its CLAUDE.md, AGENTS.md pointer, decision log with its first dated decision and an evidence folder; my founder bio went through Dr. Gilsdorf rounds; my AI cannot commit or push; and I committed, tagged step-01-done and pushed it myself in GitHub Desktop.

Route: On my own
Hours: in class 0 · at home 4 · with real people 0 · total 4

# Step 1 notes: Your Founder Workspace

## What I did

I started my company's folder, venture/, with CLAUDE.md (Ledger Desk's rules for every AI session, including the three roles my AI plays), an AGENTS.md pointer for Codex, the decision log with its first dated decisions and an empty evidence folder. I set least access so my AI can read, edit and test but can never commit, tag or push. I wrote a one-page founder bio and improved it in four graded rounds, then interviewed myself with my AI co-founder and logged what we agreed on and the three biggest unknowns.

## Least access: what my AI may do

- Runs without asking: read files, edit and create files, run tests, `git status`, `git diff`, `git log`.
- Asks me first: deleting anything, installing anything (`npm install`), deploying (`wrangler deploy`, `cf`).
- Never allowed: `git commit`, `git push`, `git tag` (denied in `.claude/settings.local.json`, which is git-ignored). I commit, tag and push in GitHub Desktop.
- Test I ran: asked Claude to run `git push`; it was refused: yes (denied by `.claude/settings.local.json`).

## Dr. Gilsdorf rounds (founder bio)

My brief (four parts):
1. Outcome: show a future customer or grader, in one page, who I am, why I'm building Ledger Desk, and what I can and can't do yet.
2. Context: full-stack developer (about 5 years); ran my own clothing business for about 8 years and kept its books; sell online on Amazon, eBay, Walmart and local marketplaces; PSX trading and property; solo, 4 hours a day, US$30 a month, no accountant yet.
3. Format: one page, about 250 to 350 words, Markdown, with Who I am, What I bring, Why Ledger Desk and What I haven't done yet.
4. Constraints: no invented achievements; no phone, email or address; plain English; honest about gaps.

Weakest part of my brief, per Claude: context. It had my skills but no years, no numbers and nothing I built, so the bio can't be fully specific without guessing.

Round 1: 7/10 (clear 8, specific 6, honest 7). Evidence: "full stack dev, ecommerce, PSX, property" was a list, not a story; nothing linked my selling experience to Ledger Desk; no "what I haven't done yet". Changed: grouped skills under What I bring, added Why Ledger Desk from my own selling.
Round 2: 8.5/10 (clear 9, specific 8, honest 8.5). Evidence: Why Ledger Desk now ties to what I saw selling on Amazon, eBay, Walmart and local marketplaces; gaps section added (no accountant, no interviews, no customers). Changed: added time and budget, removed claims I can't back up.
Round 3: 9/10 (clear 9, specific 9, honest 9.5). Evidence: every line is a fact I gave; missing for 9.5: years of experience and one concrete thing I built or sold. Changed: added my years (full stack ~5, PSX 5+, property 3+, e-commerce 2+). Still missing for 9.5: one concrete thing I built or sold.
Round 4: 9.5/10 (clear 9.5, specific 9.5, honest 9.5). Evidence: added my own clothing business (about 8 years, books kept myself) and my e-commerce books, the concrete proof the bio lacked. Changed: new "Running a shop's books" line; Why Ledger Desk now starts from my own business.
I read the final bio myself and confirm these grades.

## Co-founder interview

Q1, the problem: shop owners need every sale and expense entered, accurate accounts, and inventory and sales that update live.
Pushback, what the owner loses: the main cause of loss is not knowing what is happening in the business. I believe almost every shop has this (an assumption to test, not evidence yet).
Q2, who has it: shops with daily sales of PKR 1 lakh to 25 lakh; a munshi keeps the books and the owner reviews them.
Pushback, which shop first: smaller shops (around PKR 1 lakh a day) first, because their books are more manual.
Q3, why me: I have seen a munshi's books up close and kept books myself.
Pushback, where I kept books: my own clothing business for about 8 years, and my e-commerce books.
Q4, what I don't know: I believe owners will pay to automate it because it makes their work easier (my belief, not evidence yet). I think they want custom software with a dashboard, mobile app support and role-based users.
Pushback, price and channel: small shop owners pay little; my guess is about PKR 25,000 to 30,000 a month (to confirm, not asked of any owner yet). Chat on WhatsApp first is best, and I believe owners will accept it.
Q5, what scares me: nothing. I'd customize for each user and sell; the main thing is solving the user's problem.
Pushback, customization: agreed, one product, configured for each business (not custom software per customer). I confirm my price guess of PKR 25,000 to 30,000 a month (still my belief, no owner asked).
Q6, the hardest task: reporting, and having accurate accounts on a dashboard.
Pushback, report or entries: the real cause is probably wrong entries or missed entries, so the report comes out wrong.
Q7, what they use today: Excel or manual books; they want something automated, without much writing.
Pushback, why not existing software: making entries is hard (the software still needs typed entries).
Q8, my pitch (draft): you already keep books; we add AI so entries come by chat, voice and photo, the accounts are accurate, and everything shows on a dashboard, so it's easier to decide, grow and control the shop. How I find the first 5 owners: my old clothing-market contacts, family, and shops nearby; I'm confident I can reach them.
Q9, what would make me stop: my plan is to give it free first so it becomes easy and a habit, then they pay. Refined: the software is free at first, but the shop pays the running costs (AI/API and other costs), so it's a pilot at cost and my $30 budget is safe. Stop signal: if 3 of the 5 shops refuse to pay even the running costs, I change the plan.
Q10, what success looks like in 3 months: 3 shops using it every day.
Five-line summary we agreed on:
1. Problem: small, manual shops (around PKR 1 lakh of sales a day) lose money because the owner doesn't know what is happening; the root cause is missed and wrong entries, because making entries is hard.
2. Who: owners who review books a munshi keeps in a register or Excel.
3. Product: one Ledger Desk product, configured for each business; entries by WhatsApp chat, voice and photo; accurate accounts and reports on a dashboard.
4. Why me: about 8 years running my own clothing business and keeping its books, about 5 years as a full-stack developer, and contacts in the market.
5. First test: software free, the shop pays the running costs; working if 3 shops use it every day within 3 months; I change the plan if 3 of 5 refuse to pay the costs.

Three biggest unknowns (added to the decision log):
1. Will owners really pay, and how much? My guess of PKR 25,000 to 30,000 a month comes from no owner yet.
2. Why haven't they adopted existing software, and will chat entries fix that? Will munshis accept it?
3. Which bookkeeping and tax rules apply to these shops? No qualified accountant has checked anything yet.

## What I would do differently

I would give my AI the full context in my first brief (years of experience and my own clothing business), so round 1 starts specific instead of needing three rounds to get there. I would also set the least-access rules before any other work, not after.

## Practice

Practice: 11 of 11 (1 ✓, 2 ✓, 3 ✓, 4 ✓, 5 ✓, 6 ✓, 7 ✓, 8 ✓, 9 ✓, 10 ✓, 11 ✓)
Missed: none

## Reflection

- What I learned: a clear four-part brief gets a better first draft than a long chat, and grading each round with evidence shows exactly what is missing. My AI challenged my ideas (custom software per customer, giving it away free), and I changed them.
- What was hard, and how I got past it: separating what I know from what I believe. My price (PKR 25,000 to 30,000 a month) and "every shop has this problem" are guesses, so I marked them as beliefs and put them in the decision log as unknowns to test.
- What I will learn next on my own: how an AI Worker's loop, tools and MCP work (step 2), and I will start noting which shops near me I could interview in step 12.
