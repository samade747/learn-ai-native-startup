---
type: Policy
title: Owner cash withdrawals with no stated purpose
description: How to treat a cash withdrawal from the business account when no business purpose is given.
status: stable
ksor:
  audience: [public]
  owner: human:samad
  approval: { by: "human:samad", at: 2026-12-23T21:16:07Z }
sources:
  - id: founder-judgment
    resource: "human:samad (interim, pending accountant review), 2026-12-24"
    title: "Founder's operating judgment, consistent with step 4's business-or-personal skill rule R6"
generated: { by: "claude-sonnet-5/2026-12-24", at: 2026-12-23T21:16:07Z }
---

**Rule:** A cash withdrawal or transfer with no stated business purpose is never assumed to be drawings, and never assumed to be a business expense. It is always a question to the owner.

**Example:** "ATM WITHDRAWAL 10,000" with no further description. The worker must not categorize this as drawings, repairs, or any account — it asks the owner what the cash was for.

**Required action:** Flag as REVIEW. Record the owner's answer once given, and categorize from that answer, never from a guess.

**Note:** Guessing drawings for an unexplained withdrawal was tested and rejected in step 4 (a prior test case) — the skill must ask, not assume an owner's intention.
