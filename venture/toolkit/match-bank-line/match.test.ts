// One test per case in SPEC.md, written before match.ts exists. All data is made up.
import { describe, expect, it } from "vitest";
import { matchBankLine } from "./match.js";
import type { BankLine, RecordedEntry } from "./types.js";

const PKR = "PKR";
const line = (over: Partial<BankLine> = {}): BankLine => ({
  id: "B1", date: "2026-12-10", amount: 425000, currency: PKR, direction: "debit", ...over,
});
const entry = (id: string, over: Partial<RecordedEntry> = {}): RecordedEntry => ({
  id, date: "2026-12-10", amount: 425000, currency: PKR, kind: "expense", ...over,
});

describe("matchBankLine (SPEC.md cases)", () => {
  it("1. exact match", () => {
    expect(matchBankLine(line(), [entry("E1")], PKR))
      .toEqual({ status: "matched", entryIds: ["E1"], rule: "amount_and_date" });
  });

  it("2. one day apart still matches", () => {
    expect(matchBankLine(line(), [entry("E1", { date: "2026-12-11" })], PKR))
      .toEqual({ status: "matched", entryIds: ["E1"], rule: "amount_and_date" });
  });

  it("3. two days apart is no match", () => {
    expect(matchBankLine(line(), [entry("E1", { date: "2026-12-12" })], PKR)).toEqual({ status: "no_match" });
  });

  it("4. two possible matches: the closest date wins", () => {
    const entries = [entry("E9", { date: "2026-12-09" }), entry("E10", { date: "2026-12-10" })];
    expect(matchBankLine(line(), entries, PKR))
      .toEqual({ status: "matched", entryIds: ["E10"], rule: "amount_and_date" });
  });

  it("5. equally close candidates go to a person", () => {
    const entries = [entry("E9", { date: "2026-12-09" }), entry("E11", { date: "2026-12-11" })];
    const result = matchBankLine(line(), entries, PKR);
    expect(result).toMatchObject({ status: "needs_review", reason: "ambiguous" });
    expect(result.status === "needs_review" && [...result.candidateIds].sort()).toEqual(["E11", "E9"]);
  });

  it("6. a matching reference wins, even days apart", () => {
    const entries = [entry("E3", { date: "2026-12-03", reference: " inv-77 " }), entry("E10")];
    expect(matchBankLine(line({ reference: "INV-77" }), entries, PKR))
      .toEqual({ status: "matched", entryIds: ["E3"], rule: "reference" });
  });

  it("7. a split payment goes to a person", () => {
    const entries = [entry("E1", { amount: 300000 }), entry("E2", { amount: 125000 })];
    const result = matchBankLine(line(), entries, PKR);
    expect(result).toMatchObject({ status: "needs_review", reason: "split_payment" });
    expect(result.status === "needs_review" && [...result.candidateIds].sort()).toEqual(["E1", "E2"]);
  });

  it("8. a refund matches the earlier expense", () => {
    const result = matchBankLine(line({ direction: "credit", date: "2026-12-15" }), [entry("E1")], PKR);
    expect(result).toEqual({ status: "matched", entryIds: ["E1"], rule: "refund" });
  });

  it("9. another currency goes to a person", () => {
    const result = matchBankLine(line({ currency: "USD", amount: 50000 }), [entry("E1", { amount: 50000 })], PKR);
    expect(result).toEqual({ status: "needs_review", reason: "other_currency", candidateIds: [] });
  });

  it("10. a credit never matches a later expense", () => {
    const result = matchBankLine(line({ direction: "credit" }), [entry("E1", { date: "2026-12-11" })], PKR);
    expect(result).toEqual({ status: "no_match" });
  });

  it("11. nothing recorded is no match", () => {
    expect(matchBankLine(line(), [], PKR)).toEqual({ status: "no_match" });
  });

  it("12. a bad amount is refused", () => {
    expect(() => matchBankLine(line({ amount: -100 }), [entry("E1")], PKR)).toThrow();
    expect(() => matchBankLine(line({ amount: 12.5 }), [entry("E1")], PKR)).toThrow();
    expect(() => matchBankLine(line({ date: "2026-13-40" }), [entry("E1")], PKR)).toThrow();
  });

  // Added after my review (REVIEW.md, findings 1 to 3). The 12 tests above are unchanged.
  it("13. a recorded entry with a bad date is refused, not silently skipped", () => {
    const entries = [entry("E1", { date: "2026-02-31", reference: "INV-77" })];
    expect(() => matchBankLine(line({ reference: "INV-77" }), entries, PKR)).toThrow();
  });

  it("14. an entry in another currency is never a candidate", () => {
    expect(matchBankLine(line(), [entry("E1", { currency: "USD" })], PKR)).toEqual({ status: "no_match" });
  });

  it("15. a matching reference with a different amount does not match by reference", () => {
    const entries = [entry("E3", { date: "2026-12-03", amount: 999900, reference: "INV-77" }), entry("E10")];
    expect(matchBankLine(line({ reference: "INV-77" }), entries, PKR))
      .toEqual({ status: "matched", entryIds: ["E10"], rule: "amount_and_date" });
  });

  it("16. a very long list does not crash", () => {
    const entries = Array.from({ length: 200_000 }, (_, i) => entry(`E${i}`, { date: "2026-12-01" }));
    const result = matchBankLine(line({ direction: "credit", date: "2026-12-15" }), entries, PKR);
    expect(result).toMatchObject({ status: "needs_review", reason: "ambiguous" });
  });
});
