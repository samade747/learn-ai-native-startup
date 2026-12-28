# Market and competitors (draft)

All links were opened by Claude's web search during this session; the founder must personally open and re-check each one before relying on it at the Idea gate (step 15), per the step's own instruction. Anything marked **unconfirmed** could not be verified from a primary source and should not be treated as fact.

## 1. Competitors in four tiers

### Direct (same work, same buyers: bookkeeping/ledger help for small shop owners)

| Competitor | Who they serve | How they charge | Source |
| --- | --- | --- | --- |
| **DigiKhata** | Free digital khata (ledger) app for shopkeepers; also powers Mashreq Bank's NEO BIZ bookkeeping feature in Pakistan | Free (consumer app) | [PropPakistani on DigiKhata](https://propakistani.pk/2021/09/15/whats-so-trendy-about-digikhata-a-free-pakistani-business-management-app/amp/), [Mashreq NEO BIZ](https://www.mashreq.com/en/pk/neobiz/bookkeeping/) |
| **Easy Khata (by Bazaar)** | Karachi B2B marketplace's ledger/accounting tool for retailers | Free, bundled with Bazaar's marketplace | [kr-asia.com on Easy Khata](https://kr-asia.com/bazaar-launches-digital-ledger-app-easy-khata-100000-merchants-sign-on-in-less-than-two-months) |
| **Udhaar Book / CreditBook** | Pakistani khata-style ledger, cashbook, invoicing and stock apps for small shopkeepers | Free, consumer app | [Udhaar Book, App Store](https://apps.apple.com/app/1542333203) |
| **HysabOne / Tijarah Accounting / AI Munshi** | Retail- and wholesale-focused POS + accounting + khata software for Pakistani shops | Vendor pages cite roughly PKR 2,000–10,000/month (**unconfirmed** — no independent pricing source found) | [HysabOne accounting-software guide](https://blog.hysabone.com/?p=17), [Tijarah Accounting, GetApp](https://www.getapp.co.uk/software/2416228/tijarah-accounting), [AI Munshi, GoodFirms](https://www.goodfirms.co/software/ai-munshi) |
| **Local freelance/firm bookkeepers in Karachi** | Small firms and solo bookkeepers doing manual-entry bookkeeping for SMEs (the formal version of what munshis do informally) | Karachi freelancers ~US$7–35/hour (Upwork); firms don't publish rates | [Upwork: bookkeepers in Karachi](https://www.upwork.com/hire/bookkeepers/pk/karachi/), [Bookkeeping Pro, Karachi](https://www.mustakbil.com/companies/company/138253) |

### Indirect (a different way to solve the same problem, including doing nothing)

| Competitor | Who they serve | How they charge | Source |
| --- | --- | --- | --- |
| **The status quo: paper registers, Excel, WhatsApp, and the owner's own munshi** | Every shop owner who hasn't adopted any digital tool | Whatever the munshi is already paid; otherwise free | [Urcapk on Pakistani SME record-keeping](https://urcapk.com/business-setup-growth/effective-bookkeeping-tips-for-small-businesses-in-pakistan/) |
| **General accounting software (not retail-specific): Zoho Books, QuickBooks** | Larger or more formal SMEs that need invoicing, payroll, multi-user access | Zoho Books from $15/mo (free plan under $50K/yr revenue); QuickBooks Online from $38/mo | [Zoho Books pricing](https://www.zoho.com/books/pricing/pricing-comparison.html), [QuickBooks vs Zoho comparison](https://quickbooks.intuit.com/ph/data-migration/zoho-vs-quickbooks/) |
| **Bank-embedded bookkeeping: Mashreq NEO BIZ, HBL Digital Invoicing** | SME bank-account holders who get bookkeeping/invoicing bundled into their banking app | Bundled with the bank account, no separate charge (**unconfirmed** pricing beyond that) | [Mashreq NEO BIZ bookkeeping](https://www.mashreq.com/en/pk/neobiz/bookkeeping/), [HBL Digital Invoicing](https://www.hbl.com/business/business/sme-banking/hbl-freedom-account) |

### Possible acquirers

| Company | Why they might acquire | Source |
| --- | --- | --- |
| **Bazaar** | Already built and distributed a ledger tool (Easy Khata) to its retailer base; an AI-assisted bookkeeping layer would deepen its existing relationship with the same buyers | [kr-asia.com on Easy Khata](https://kr-asia.com/bazaar-launches-digital-ledger-app-easy-khata-100000-merchants-sign-on-in-less-than-two-months) |
| **Mashreq / HBL (or another SME-focused bank)** | Already bundling bookkeeping into their SME banking apps; buying a working AI layer is faster than building one | [Mashreq NEO BIZ](https://www.mashreq.com/en/pk/neobiz/bookkeeping/) |
| **Zoho / Intuit (QuickBooks)** | Global accounting platforms expanding into South Asia's underserved small-shop segment, where their own products are priced and designed for larger, more formal businesses | [Zoho Books pricing](https://www.zoho.com/books/pricing/pricing-comparison.html) |

### Adjacent players who could move in

| Company | How they could move in | Source |
| --- | --- | --- |
| **Any existing khata app (DigiKhata, Udhaar Book, CreditBook)** | Add AI-based categorization and review workflows to their existing free ledger apps — they already have the distribution and the data habit | [Udhaar Book, App Store](https://apps.apple.com/app/1542333203) |
| **Local retail POS/accounting vendors (HysabOne, Tijarah)** | Add an AI extraction layer on top of their existing POS and bookkeeping features | [HysabOne features](https://hysabone.com/features/) |
| **Outsourced-accounting firms (ETaxProfessionals, Fidara Orbis, URCA)** | Build or buy an AI tool to make their own staff's manual work faster, undercutting a standalone AI-bookkeeping product on price | [Clutch: Top Financial Services Firms in Pakistan](https://clutch.co/pk/financial-services) |

**Incumbent systems and their API/marketplace** (for the piggyback-vs-native question in `vertical-decision.md` §6): of the systems above, only Zoho Books and QuickBooks have a documented public API and an app marketplace — [Zoho Books API limits by plan](https://www.zoho.com/kw/books/pricing/pricing-comparison.html), [QuickBooks' open API via Intuit Developer](https://quickbooks.intuit.com/global/pakistan/). The consumer khata apps (DigiKhata, Udhaar Book, Easy Khata) have no documented public API. This confirms what §6 already assumed: the target beachhead (independent clothing shops using paper, Excel, WhatsApp and a munshi) runs none of the systems that have a piggyback-ready API — which is why native-first was the right call, not a guess in need of correction.

## 2. What their customers complain about

**Khatabook (closest functional analog to the Pakistani khata apps; itself used by some Pakistani shopkeepers per older reports)** — grouped from [G2 reviews](https://www.g2.com/products/khatabook/reviews) and [Capterra](https://www.capterra.com/p/197475/KhataBook/):
- Weak first-time onboarding — no in-app tutorial, and checking the profile is described as complicated
- A limited reports section — some reviewers say they can't check all the reports they need
- No online payment collection from customers built into the ledger

**Zoho Books** — grouped from [Capterra reviews](https://www.capterra.com/p/163115/Zoho-Books/reviews/) and a [GetApp feature summary](https://www.getapp.com/finance-accounting-software/a/zoho-books/reviews/):
- Pricing and subscription cost, especially for the more advanced tiers
- Slow customer support response times
- Persistent software glitches and unreliable bank synchronization
- A learning curve that challenges small-business users, especially around tutorials and entering transactions

**Manual bookkeeping itself (the real current alternative, not a product)** — grouped from business-advice sources, not product reviews, since no forum thread of real owner complaints turned up in this search:
- Misclassified personal-vs-business expenses discovered only at year-end or tax time, per [PKC India on common bookkeeping errors](https://www.pkcindia.com/blog/common-bookkeeping-errors/)
- Entries delayed because the owner is occupied with other shop tasks, per [Tally Solutions on accounting tasks](https://tallysolutions.com/business-guides/5-accounting-tasks-every-small-business-owner-should-know/)
- Incomplete or inaccurate records from handwritten registers or informal spreadsheets, per [Urcapk on Pakistani SME record-keeping](https://urcapk.com/business-setup-growth/effective-bookkeeping-tips-for-small-businesses-in-pakistan/)

**Honest gap:** I found no independent user reviews for the Pakistani retail-specific tools (HysabOne, Tijarah Accounting, AI Munshi) — their review pages show zero or near-zero ratings. I also found no forum thread where a real shop owner complains about their munshi by name. Step 12's interviews are where this gap gets filled with real evidence, not another search.

## 3. Market size (bottom-up, smallest defensible number first)

**Buyer count, built up from public data:**

| Step | Number | Source / assumption |
| --- | --- | --- |
| Clothing & accessories stores, all of Pakistan | 49,819 | [poidata.io, clothing stores in Pakistan, as of June 2026](https://www.poidata.io/report/clothing-store/pakistan) — a scraped business directory, not a census; **unconfirmed** |
| Of those, in Karachi | 6,626 (13.3%) | Same source |
| Nationwide organized chain stores (all retail categories) | 3,911, ~13% in Karachi ≈ 508 | [PIDE, "Formal Domestic Retail and the Story of Chain Stores in Pakistan," 2023](https://file.pide.org.pk/pdfpideresearch/discourse-2023-05-25-formal-domestic-retail-and-the-story-of-chain-stores-in-pakistan.pdf) — covers all retail, not clothing specifically |
| **My assumption:** share of Karachi clothing stores that are independent (not organized chains) | 90% | Labeled as my own judgment call, not sourced: chains are a small fraction of all Pakistani retail (3,911 nationwide against tens of thousands of individual stores), so clothing is unlikely to be very different |
| → Independent clothing shops in Karachi | 6,626 × 0.90 ≈ **5,900** | Computed |
| **My assumption:** share of those that fit the beachhead (1–3 outlets, still manual bookkeeping) | 70% | Labeled as my own judgment call; no source splits shops by outlet count or software use — this is exactly what step 12 needs to check |
| → Karachi shops matching the beachhead | 5,900 × 0.70 ≈ **4,100** | Computed |

**What each would spend, built up from public data:**

- My own early guess (decision-log, step 1): owners might pay **PKR 25,000–30,000/month** for a fully managed bookkeeping service. Unverified — this is my guess, not evidence.
- Anchor: a munshi-grade bookkeeping clerk's wage floor is PKR 36,164/month under Punjab's minimum-wage schedule for the chambers-and-commission-agents industry, "Ministerial – B" grade, effective July 2023 — [WageIndicator, Punjab minimum wage](https://wageindicator.org/salary/minimum-wage/pakistan/168-punjab/314-chambers-and-commission-agents-industry). This is a different province's wage floor for a different industry, not a Karachi shop-munshi market rate, so treat it only as a rough anchor: a managed service priced below a full munshi's wage is at least directionally plausible.
- **I'm using the low end of my own guess, PKR 25,000/month, as the conservative figure for every calculation below.**

**TAM** (nationwide independent clothing shops, same spend assumption): 49,819 × 0.90 ≈ 44,800 shops × PKR 25,000/month × 12 = **PKR 13.44 billion/year (≈ US$48.7 million/year** at PKR 276/USD, [State Bank of Pakistan mark-to-market rate, 11 December 2026](https://www.sbp.org.pk/assets/document/mark-to-market-revaluation-exchange-rate-11-december-2026.pdf)**)**.

**SAM** (the actual beachhead: Karachi, independent, 1–3 outlets): 4,100 shops × PKR 25,000/month × 12 = **PKR 1.23 billion/year (≈ US$4.46 million/year)**.

**SOM** (realistic capture in the first 1–2 years through the munshi/accountant channel, the headline number):
`vertical-decision.md` §3 says munshis "already serve several clothing retailers each"; I'll use 5 shops per munshi as a conservative reading of "several." Decision-log row 28 commits to approaching 3 munshis this month; scaling that modestly over 1–2 years (my own assumption, labeled, not a forecast) to **15 munshi partners** signed in total:
15 munshis × 5 shops each = **75 shops** × PKR 25,000/month × 12 = **PKR 22.5 million/year (≈ US$81,500/year)**.

**This is ≈1.8% of the SAM (75 of 4,100 shops) — the headline SOM is PKR 22.5 million (≈US$81,500) a year, not the TAM or SAM figures above.**

**A sceptical investor's challenge to every assumption here:**
1. *"Your 90% independent and 70% beachhead-fit numbers are both guesses with no source."* True, and stated as such — this is exactly why step 12's interviews exist: to replace both percentages with counts from a real sample of shops.
2. *"Your PKR 25,000/month spend figure comes from your own step-1 guess, not a munshi wage, a competitor's price, or an owner's stated budget."* Also true. The munshi wage-floor anchor (PKR 36,164) is the only real wage number I found, and it's from a different province and industry.
3. *"5 shops per munshi and 15 munshi partners in 1–2 years are both arbitrary."* Yes — these are the two numbers most likely to be wrong, and the ones step 12 and the first pilot outreach (decision-log row 28) will test directly within a month, not a year.
4. *"If even one of these optimistic assumptions is halved, the SOM is roughly US$40,000/year — is that worth building a company for?"* That question is for section 6, the road to scale, not this section — and it's a fair one.

## 4. Who decides

- **Budget holder:** the shop owner. `vertical-decision.md` test 4 already names this as unverified — owner-managed shops plausibly give the owner purchasing authority, but this hasn't been confirmed with a real owner yet.
- **Influencer (and the person who would actually operate the system day to day):** the munshi or accountant. They don't sign the contract, but per the case against (`vertical-decision.md` §5, objection #3) they can block adoption entirely by discouraging the owner, regardless of what the owner thinks of the idea.
- **Who can block:** the munshi, informally, by never actually using the tool even if the owner says yes — this is a real risk named in riskiest assumption #2 in `problem.md`, not a hypothetical.
- **Honest gap:** I found no source — public or interview — confirming who actually signs for a tool like this in a family-run shop (the owner alone, or jointly with a family member who co-owns). This is a step-12 question, not one public data can answer.

## 5. Three trends

| Trend | Tailwind / Headwind | Why | Source |
| --- | --- | --- | --- |
| **Regulatory: FBR's POS/e-invoicing integration mandate is expanding** | **Tailwind, if it reaches small retailers** — currently uncertain | As of March 2026, 12,950 integrations were recorded, mostly Tier-1/large retailers; a February 2026 draft (SRO 288/2026) names specific sectors (hotels, marriage halls, clubs, schools, courier, beauty parlours) but I found no source naming independent clothing shops as covered yet. If the mandate reaches this beachhead, it creates exactly the kind of mandatory digital record-keeping work Ledger Desk already does — but right now it's a maybe, not a confirmed tailwind. | [Tribune on FBR POS integration](https://tribune.com.pk/story/2599130/fbr-links-13k-major-retailers-to-pos), [KPMG tax alert on SRO 288/2026](https://assets.kpmg.com/content/dam/kpmg/pk/pdf/2026/03/Tax-Alert.pdf) |
| **Technological: Pakistani trust in AI with money is still shallow** | **Headwind** | 82% of Pakistani shoppers have used AI tools, but only 42% say they'd trust an AI agent to complete a checkout transaction — people are comfortable with AI around shopping, but not yet with AI touching money directly. This maps straight onto riskiest assumption #1 in `problem.md` (owners trusting AI with their books). | [PropPakistani, Visa-commissioned AI shopping trust study](https://propakistani.pk/2026/06/09/over-90-pakistanis-are-using-ai-for-shopping-but-only-few-seem-to-trust-it-study/amp/) |
| **About the people we serve: workplace AI use is already widespread, even informally** | **Tailwind** | 86% of Pakistani professionals surveyed say they use AI tools at work, often without formal training or official approval ("shadow IT"). This doesn't prove shop owners or munshis use AI yet, but it suggests the idea of an AI tool in a daily workflow is not a foreign concept to Pakistanis generally, which should lower (not remove) the adoption barrier named above. | [Business Recorder on Kaspersky AI-workplace survey](https://www.brecorder.com/news/40388429) |

**Where I'm being optimistic, on rereading this file:** the SOM's 90%/70% filters and the "15 munshi partners in 1-2 years" figure are the most hopeful numbers in the whole document, and none of them has a source — they're my own guesses, clearly labeled, but still guesses. The regulatory trend is marked a tailwind "if it reaches small retailers," which is doing a lot of work in one sentence; today, it isn't confirmed to apply to this beachhead at all.

## 6. The road to scale

**My target, written before any calculation:** a $10 million company, assuming a 10x revenue multiple (my own assumption, not a market benchmark — multiples move with growth, margins, retention and the market of the day).

**Working back:**
- Required ARR = $10,000,000 ÷ 10 = **$1,000,000/year** (≈$83,333/month)
- At PKR 25,000/month per customer (≈$90.58/month, ≈$1,086.96/year, at PKR 276/USD): $1,000,000 ÷ $1,086.96 ≈ **920 customers**
- Against the Karachi beachhead's SAM of 4,100 shops (section 3): 920 ÷ 4,100 ≈ **22.4%** of the entire serviceable market — matching my own guess before this calculation.

**Is that defensible from the beachhead alone?** No, and not by a small margin. Section 3's own SOM — the realistic capture in the first 1–2 years through the munshi channel — was only 75 shops (1.8% of the SAM). 920 customers is roughly **12 times** that SOM. Capturing 22.4% of one city's one retail category through word-of-mouth munshi referrals, with no committed munshi partner yet, is not a plan; it's a hope.

**Expansion path** (bottom-up, same method as section 3):

1. **Beachhead — Karachi, independent clothing shops, 1–3 outlets:** SAM ≈ 4,100 shops, ≈US$4.46M/year (section 3).
2. **Same job, new buyer — Karachi, independent footwear/shoe shops:** 1,184 shoe stores in Karachi, [poidata.io, August 2026](https://poidata.io/report/shoe-store/pakistan). Applying the same labeled 90% independent / 70% beachhead-fit filters as section 3: 1,184 × 0.90 × 0.70 ≈ **746 shops** × PKR 300,000/year ≈ PKR 223.8M/year ≈ **US$811,000/year** SAM.
3. **Same job, new geography — Lahore + Islamabad/Rawalpindi, independent clothing shops:** PIDE's 2023 study says three metros (Lahore, Karachi, Islamabad/Rawalpindi) hold about 50% of individual stores nationwide, while poidata.io puts Karachi alone at 13.3% of national clothing stores. As a labeled, rough estimate (no source splits the other two metros out for clothing specifically), I'm assuming Lahore + Islamabad/Rawalpindi combined hold about 1.2× Karachi's clothing-store count ≈ 7,951 stores. Applying the same 90%/70% filters: 7,951 × 0.90 × 0.70 ≈ **5,009 shops** × PKR 300,000/year ≈ PKR 1.503 billion/year ≈ **US$5.44M/year** SAM.

**Combined SAM across all three:** $4.46M + $0.81M + $5.44M ≈ **$10.71M/year**, covering roughly 9,855 beachhead-fit shops. The same $1M ARR target against this combined pool needs 920 ÷ 9,855 ≈ **9.3%** share — still a lot for an early company, but far more defensible than 22.4% of one city's one category.

**A sceptical investor's case for the opposite verdict** (that the $10M target is still out of reach): expanding into footwear shops and two new cities means three new munshi networks with zero existing relationships, three sets of local trust to build from scratch, and no evidence yet that even the first, easiest munshi conversation in Karachi succeeds — decision-log row 28's "3 munshis this month" hasn't returned a result yet. Sizing an expansion path on paper is not the same as having any reason to believe it converts faster than the beachhead did.

**My verdict:** A $10 million company is not supportable from the Karachi clothing-shop beachhead alone — 22.4% of a 4,100-shop SAM, won through munshi referrals with no committed partner yet, is not a plan I can defend. But after role-playing Bazaar (section 1's best-funded competitor) attacking this venture, I don't think the fix is simply "size bigger adjacent markets on paper." Bazaar's real advantage isn't AI — it's that it already owns the owner relationship through commerce, so it pays none of the trust-building cost Ledger Desk does. If Bazaar or anyone else bolts AI bookkeeping onto a relationship they already have, munshi-sourced growth alone leaves me exposed to a single channel I don't control. So my verdict has two parts: I'm staying munshi-first for now, because it's the only channel with any evidence behind it and it preserves the trust/review advantage a munshi gives — but I'm not betting the whole company on that one channel, and I plan to explore direct owner relationships in parallel rather than waiting for this to become a forced second decision later. The footwear/new-city expansion path above still matters for reaching $10M in scale, but it doesn't answer the channel-concentration risk; that's a separate problem I need to start probing in step 12, alongside the three riskiest assumptions already named in `problem.md`. I'm not changing the target today — I'm recording that the beachhead alone can't carry $10M, that my expansion math depends on steps I haven't attempted yet, and that my distribution plan now explicitly includes not relying on munshis as the only door to owners.
