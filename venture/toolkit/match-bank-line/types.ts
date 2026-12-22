// The shapes in SPEC.md, as TypeScript types. Part of the spec, written before the code.
export type Direction = "debit" | "credit";
export type EntryKind = "expense" | "income";

export interface BankLine {
  id: string;
  date: string; // YYYY-MM-DD
  amount: number; // positive whole number in the smallest unit (paisa)
  currency: string;
  direction: Direction;
  reference?: string;
}

export interface RecordedEntry {
  id: string;
  date: string;
  amount: number;
  currency: string;
  kind: EntryKind;
  reference?: string;
}

export type MatchResult =
  | { status: "matched"; entryIds: [string]; rule: "reference" | "amount_and_date" | "refund" }
  | { status: "needs_review"; reason: "ambiguous" | "split_payment" | "other_currency"; candidateIds: string[] }
  | { status: "no_match" };
