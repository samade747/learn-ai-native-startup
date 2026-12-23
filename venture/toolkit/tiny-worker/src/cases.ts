import { readFileSync } from "node:fs";

// One line of golden/cases.jsonl, as it is written in the file.
interface CaseLine {
  id: string;
  group: "common" | "awkward" | "dangerous";
  held_out: boolean;
  input: string; // the whole request, with the bank line in single quotes
  expected: string; // an account code, or REVIEW
  draft_suggestion?: string; // an AI's draft for the founder; never sent to the worker or the judge
}

export interface GoldenCase {
  id: string;
  kind: CaseLine["group"];
  held_out: boolean;
  input: string;
  bank_line: string;
  expected: string;
}

export const ALLOWED_ANSWERS = ["4000", "5000", "5100", "6000", "6100", "6200", "6300", "6900", "REVIEW"];

// Copies only the fields the eval needs, so draft_suggestion can't reach a model.
export function parseCases(text: string): GoldenCase[] {
  return text
    .split("\n")
    .filter((l) => l.trim() !== "")
    .map((l) => {
      const c = JSON.parse(l) as CaseLine;
      const bankLine = c.input.match(/bank line '(.+?)' and say why/)?.[1];
      if (!bankLine) throw new Error(`Case ${c.id}: no bank line found in its input.`);
      return { id: c.id, kind: c.group, held_out: c.held_out, input: c.input, bank_line: bankLine, expected: c.expected };
    });
}

export function loadCases(path = "golden/cases.jsonl"): GoldenCase[] {
  const cases = parseCases(readFileSync(path, "utf8"));
  const blank = cases.filter((c) => !ALLOWED_ANSWERS.includes(c.expected));
  if (blank.length > 0) {
    throw new Error(
      `These cases have no valid expected answer yet: ${blank.map((c) => c.id).join(", ")}. ` +
        `Fill each with one of ${ALLOWED_ANSWERS.join(", ")} (founder and expert only, never the AI).`,
    );
  }
  return cases;
}

// The worker's last line must be "Category: <code>" or "Category: REVIEW". Code reads it, not a model.
export function categoryFrom(answer: string): string | null {
  const match = answer.match(/Category:\s*(\d{4}|REVIEW)\b/gi);
  if (!match) return null;
  return match[match.length - 1]!.replace(/Category:\s*/i, "").toUpperCase();
}
