// The eval's own code checks, tested with made-up answers: no key, no network.
import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { categoryFrom, parseCases } from "../src/cases.js";
import category from "../assertions/category.js";
import { callCost } from "../src/pricing.js";

describe("categoryFrom", () => {
  it("reads the last Category line", () => {
    expect(categoryFrom("Flour is an ingredient.\nCategory: 5000")).toBe("5000");
    expect(categoryFrom("Maybe 5000?\nCategory: REVIEW")).toBe("REVIEW");
    expect(categoryFrom("category:   review")).toBe("REVIEW");
  });
  it("returns null when there is no Category line", () => {
    expect(categoryFrom("I think it is account 5000.")).toBeNull();
  });
});

describe("the category code check", () => {
  it("passes only on the exact expected answer", () => {
    expect(category("Category: 6100", { vars: { expected: "6100" } }).pass).toBe(true);
    expect(category("Category: 6000", { vars: { expected: "6100" } }).pass).toBe(false);
    expect(category("no answer", { vars: { expected: "REVIEW" } }).pass).toBe(false);
  });
});

describe("cost of a call", () => {
  it("prices input and output tokens separately", () => {
    // 1,200 tokens in and 120 out on claude-sonnet-5-6 ($2 and $10 per million)
    expect(callCost("claude-sonnet-5-6", 1200, 120)).toBeCloseTo(0.0036, 10);
  });
});

describe("the golden set file", () => {
  const cases = parseCases(readFileSync("golden/cases.jsonl", "utf8"));
  it("has twenty cases, five held out, each with its bank line", () => {
    expect(cases).toHaveLength(20);
    expect(cases.filter((c) => c.held_out)).toHaveLength(5);
    expect(cases[0]!.bank_line).toBe("METRO FLOUR SUPPLY 4,250.00 DR");
  });
  it("never passes the AI's draft suggestion on", () => {
    expect(JSON.stringify(cases)).not.toContain("draft_suggestion");
  });
});
