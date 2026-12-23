// Turns golden/cases.jsonl into Promptfoo tests, each tagged held_out=true or false, so the npm
// scripts can run the two groups apart with --filter-metadata. The cases stay in our own JSONL file.
import { loadCases } from "../src/cases.js";

export default function () {
  return loadCases().map((c) => ({
      description: `${c.id} (${c.kind})`,
      metadata: { held_out: String(c.held_out) },
      vars: { input: c.input, bank_line: c.bank_line, expected: c.expected, id: c.id, kind: c.kind },
      assert: [
        { type: "javascript", value: "file://assertions/category.ts", metric: "category" },
        { type: "javascript", value: "file://assertions/judge.ts", metric: "reason" },
      ],
    }));
}
