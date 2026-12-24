---
type: Control
title: Every entry keeps an audit trail
description: What must be recorded alongside each entry so it can be traced back to its source and its reviewer.
status: stable
ksor:
  audience: [public]
  owner: human:samad
  approval: { by: "human:samad", at: 2026-12-23T21:15:22Z }
sources:
  - id: founder-judgment
    resource: "human:samad (interim, pending accountant review), 2026-12-24"
    title: "Founder's own control requirement, consistent with the academy's rule that AI-generated entries must be validated, traceable and reviewable before being relied upon"
generated: { by: "claude-sonnet-5/2026-12-24", at: 2026-12-23T21:15:22Z }
---

**Rule:** Every entry the worker suggests keeps a record of: the original source (bank line, receipt, or owner's message), the category it suggested and why, whether it was approved, corrected or rejected, and who made that decision and when.

**Example:** A suggested categorization of "5000, ingredients" for a flour purchase keeps the original bank line text, the worker's reasoning, and a record that the owner approved it on a given date — not just the final category with no history behind it.

**Required action:** Never record a final category without keeping the trail that produced it. If an entry is corrected later, keep the original suggestion and the correction both, not just the final state (see [correction-history-requirement](correction-history-requirement.md)).
