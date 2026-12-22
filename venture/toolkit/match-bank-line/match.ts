// Written by my AI to pass match.test.ts and follow SPEC.md. Each rule is numbered as in the spec.
import type { BankLine, EntryKind, MatchResult, RecordedEntry } from "./types.js";

const WINDOW_DAYS = 1; // rule 5: my answer 1B

// Days since 1970 for a YYYY-MM-DD date, or NaN if it isn't a real date.
function dayNumber(date: string): number {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return NaN;
  const ms = Date.parse(`${date}T00:00:00Z`);
  // Date.parse accepts 2026-02-31 and rolls it over, so check the date round-trips.
  if (Number.isNaN(ms) || new Date(ms).toISOString().slice(0, 10) !== date) return NaN;
  return ms / 86_400_000;
}

const sameRef = (a?: string, b?: string) =>
  a !== undefined && b !== undefined && a.trim().toLowerCase() === b.trim().toLowerCase();

// Among candidates, the one with the closest date wins; a tie goes to a person (rule 6).
function closest(line: number, candidates: RecordedEntry[], rule: "amount_and_date" | "refund"): MatchResult {
  const gap = (e: RecordedEntry) => Math.abs(dayNumber(e.date) - line);
  // A loop, not Math.min(...list): spreading a very long list crashes (REVIEW.md, finding 3).
  let best = Infinity;
  for (const e of candidates) best = Math.min(best, gap(e));
  const winners = candidates.filter((e) => gap(e) === best);
  if (winners.length === 1) return { status: "matched", entryIds: [winners[0]!.id], rule };
  return { status: "needs_review", reason: "ambiguous", candidateIds: winners.map((e) => e.id) };
}

export function matchBankLine(bankLine: BankLine, entries: RecordedEntry[], businessCurrency: string): MatchResult {
  // Rule 1: refuse bad input instead of guessing.
  if (!Number.isInteger(bankLine.amount) || bankLine.amount <= 0) {
    throw new Error(`Bank line ${bankLine.id}: amount must be a positive whole number in the smallest unit`);
  }
  const lineDay = dayNumber(bankLine.date);
  if (Number.isNaN(lineDay)) throw new Error(`Bank line ${bankLine.id}: "${bankLine.date}" is not a real YYYY-MM-DD date`);

  // Rule 1 also covers recorded entries: a bad date is refused, never silently skipped (REVIEW.md, finding 1).
  for (const e of entries) {
    if (Number.isNaN(dayNumber(e.date))) throw new Error(`Entry ${e.id}: "${e.date}" is not a real YYYY-MM-DD date`);
  }

  // Rule 2: another currency goes to a person.
  if (bankLine.currency !== businessCurrency) {
    return { status: "needs_review", reason: "other_currency", candidateIds: [] };
  }

  // Rule 3: debit matches expense, credit matches income; other currencies are never candidates.
  const kind: EntryKind = bankLine.direction === "debit" ? "expense" : "income";
  const sameKind = entries.filter((e) => e.kind === kind && e.currency === bankLine.currency);

  // Rule 4: a matching reference with the same amount wins, whatever the dates.
  if (bankLine.reference !== undefined) {
    const byRef = sameKind.filter((e) => e.amount === bankLine.amount && sameRef(e.reference, bankLine.reference));
    if (byRef.length === 1) return { status: "matched", entryIds: [byRef[0]!.id], rule: "reference" };
  }

  // Rules 5 and 6: same amount, date within the window, closest wins.
  const inWindow = (e: RecordedEntry) => Math.abs(dayNumber(e.date) - lineDay) <= WINDOW_DAYS;
  const candidates = sameKind.filter((e) => e.amount === bankLine.amount && inWindow(e));
  if (candidates.length > 0) return closest(lineDay, candidates, "amount_and_date");

  // Rule 7: a credit with no income candidate matches an earlier expense with the same amount.
  if (bankLine.direction === "credit") {
    const earlier = entries.filter(
      (e) => e.kind === "expense" && e.currency === bankLine.currency && e.amount === bankLine.amount && dayNumber(e.date) <= lineDay,
    );
    if (earlier.length > 0) return closest(lineDay, earlier, "refund");
  }

  // Rule 8: two entries in the window that add up exactly go to a person.
  const near = sameKind.filter(inWindow);
  for (let i = 0; i < near.length; i++) {
    for (let j = i + 1; j < near.length; j++) {
      if (near[i]!.amount + near[j]!.amount === bankLine.amount) {
        return { status: "needs_review", reason: "split_payment", candidateIds: [near[i]!.id, near[j]!.id] };
      }
    }
  }

  // Rule 9.
  return { status: "no_match" };
}
