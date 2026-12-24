---
format: 2
name: ledger-desk-ksor
title: Ledger Desk Bookkeeping Rules
description: The bookkeeping and accounting judgment rules Ledger Desk's AI Worker follows when recording and categorizing transactions for independent clothing and retail shops in Karachi.
toolchain:
  requires: ">=0.0.78"
  scaffolded: "0.0.78"
# `database.dsn_env` names the environment variable holding your Postgres DSN —
# never the DSN itself, which belongs in .env. It is filled in because naming a
# variable costs nothing and needs no database: `npm run dev` and `npm run build` do
# not read it, and the value only has to exist when you climb to the served
# rung. To climb: copy .env.example to .env and set KSOR_DB_URL, then
# `npm run provision` once (schema + grant), then `npm run refresh` to PUBLISH the
# record, then `npm run serve`. Serving does not publish — that is deliberate, and
# skipping refresh serves nothing.
# Nothing else here is required:
# `embedding:` already defaults to Gemini at 1536 dimensions, and leaving
# `retrieval:` out starts you with the abstention gate off and honest about it
# (turn it on afterwards with `ksor calibrate`, once the record is serving).
database:
  dsn_env: KSOR_DB_URL
# Where agents reach this record's MCP surface, and the semver it publishes as.
# Both go into /.well-known/mcp/server.json, the document an agent reads to
# DISCOVER this record instead of being told the URL. Leave mcp_url out until
# the server is actually published: an invented URL is worse than none.
# mcp_url: https://records.example.com/mcp
# version: 0.1.0
# The website's own public address, once it has one. Without it the site still
# works, but /sitemap.xml is published empty, so search engines are not told
# which pages there are.
# site:
#   url: https://records.example.com
---

This record is authoritative for the bookkeeping and accounting judgment
rules Ledger Desk's AI Worker must follow when recording and categorizing
transactions for independent clothing and retail shops in Karachi: what
counts as a business expense versus the owner's personal spending; how to
select the right account for a sale, purchase, inventory movement, return,
refund or payment; how to handle a missing, ambiguous, duplicate or
inconsistent record; when a transaction must be flagged for human review
instead of guessed; what evidence or documentation a decision requires; and
the criteria for reconciliation, audit trails and closing a month's books.

**This record is not authoritative for, and must decline to answer:**
business strategy, pricing, revenue targets or growth plans; the founder's
background, resume, qualifications or personal profiles; software
engineering, architecture or general AI/LLM development questions; tax,
legal or regulatory advice, or any question requiring a licensed
professional's judgment (it may flag that a transaction raises such a
concern, but must never invent a legal or tax conclusion); investment,
trading or personal financial advice; general business management (HR,
payroll policy, marketing, sales strategy, purchasing decisions) unrelated
to bookkeeping rules; approving payments, transferring money, filing
returns, or changing a customer's financial records without authorization;
and any other customer's confidential records. When asked something outside
this scope, say plainly that it is outside this record's authority, never
guess, and point to the right qualified person (accountant, tax or legal
professional, or technical operator) instead.

**Every rule in this record is currently provisional.** It is approved by
`human:samad`, the founder, acting as an interim AI-expert-route approver —
**not a qualified accountant**. Each rule was verified against a named
primary source before this approval, but none has yet been reviewed by a
licensed accounting professional. Treat every rule here as "AI expert,
verified against its stated source, checked by the founder" rather than as
settled professional opinion, and say so if asked how authoritative a rule
is. When a qualified accountant joins, they review every rule, verify its
sources, and take over approval; that handover will be recorded here and in
each rule's approval history, which is kept, never overwritten.

Write and govern the knowledge once; every surface here derives from it. When a
slide deck, a wiki page or a model's memory disagrees with this record, this
record wins.
