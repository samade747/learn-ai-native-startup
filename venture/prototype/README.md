# Ledger Desk prototype (step 14)

A single-page prop for the core interaction: **munshi-led exception resolution with an AI-generated suggested resolution, verification, and a final decision.**

## What it is

One self-contained HTML file, `index.html`. No sign-in, no database, no backend, no network calls. All data is synthetic — a made-up shop, a made-up transaction, a made-up supplier name.

## How to run it

Open `index.html` directly in any browser (double-click it, or `file://` it). Nothing to install, nothing to build.

## What it shows

- One transaction with a missing purchase receipt.
- Ledger Desk's AI-generated suggested resolution for it.
- Four actions the munshi can take: **Accept**, **Edit**, **Reject**, **Verify** (and if Verify, what they checked — register, receipt, or owner).

## What it's for

To watch what a real munshi actually does with an AI-generated suggestion — accepts it as-is, edits it, rejects it, or re-verifies it independently — rather than asking them whether they'd "trust AI" in the abstract. The JSON shown after a choice is only to make the chosen action visible to the facilitator for the debrief; it isn't saved or sent anywhere.

## What it deliberately leaves out

See `venture/docs/solution-concept.md` — no owner-facing interface, no real monthly close, no real AI model call behind the suggestion.
