// Turns Promptfoo's results into eval-report.md: score per model, every failure with the
// worker's answer and the right one, and the tokens and cost of each case.
// Usage: npm run report   (reads results.json and, if present, results-held-out.json)
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { categoryFrom } from "../src/cases.js";
import { callCost } from "../src/pricing.js";
import { PRICES_READ_ON } from "../src/prices.js";
import { JUDGE_MODEL } from "../assertions/judge.js";

interface Row {
  model: string;
  id: string;
  kind: string;
  bankLine: string;
  expected: string;
  got: string | null;
  categoryOk: boolean;
  judge: string;
  pass: boolean;
  inTok: number;
  outTok: number;
  cost: number;
  judgeCost: number;
  answer: string;
}

/* eslint-disable @typescript-eslint/no-explicit-any -- Promptfoo's results file is read as plain JSON */
function rowsFrom(path: string): Row[] {
  const data = JSON.parse(readFileSync(path, "utf8"));
  const results: any[] = data.results?.results ?? data.results ?? [];
  return results.map((r) => {
    const parts: any[] = r.gradingResult?.componentResults ?? [];
    const judgePart = parts.find((p) => /^(judge:|not judged)/.test(String(p.reason ?? "")));
    const jt = judgePart?.tokensUsed;
    const answer: string = r.response?.output ?? "";
    const got = categoryFrom(answer);
    return {
      model: r.provider?.label ?? r.provider?.id ?? "?",
      id: r.vars.id,
      kind: r.vars.kind,
      bankLine: r.vars.bank_line,
      expected: r.vars.expected,
      got,
      categoryOk: got === r.vars.expected,
      judge: String(judgePart?.reason ?? "").replace(/^judge: /, ""),
      pass: Boolean(r.success),
      inTok: r.response?.tokenUsage?.prompt ?? 0,
      outTok: r.response?.tokenUsage?.completion ?? 0,
      cost: r.response?.cost ?? 0,
      judgeCost: jt ? callCost(JUDGE_MODEL, jt.prompt ?? 0, jt.completion ?? 0) : 0,
      answer,
    };
  });
}

const usd = (n: number) => `$${n.toFixed(5)}`;

function section(title: string, rows: Row[]): string {
  const models = [...new Set(rows.map((r) => r.model))];
  let md = `## ${title}\n\n| Model | Category right | Reason sound or weak | Passed both | Worker cost per job (avg) | Worker cost, all cases | Judge cost |\n| --- | --- | --- | --- | --- | --- | --- |\n`;
  for (const m of models) {
    const rs = rows.filter((r) => r.model === m);
    const cat = rs.filter((r) => r.categoryOk).length;
    const reason = rs.filter((r) => r.judge === "sound" || r.judge === "weak").length;
    const passed = rs.filter((r) => r.pass).length;
    const total = rs.reduce((s, r) => s + r.cost, 0);
    const judge = rs.reduce((s, r) => s + r.judgeCost, 0);
    md += `| ${m} | ${cat} of ${rs.length} | ${reason} of ${cat} | ${passed} of ${rs.length} | ${usd(total / rs.length)} | ${usd(total)} | ${usd(judge)} |\n`;
  }
  md += `\n### Failures\n\n`;
  const fails = rows.filter((r) => !r.pass);
  if (fails.length === 0) md += "None.\n";
  for (const f of fails) {
    const firstLines = f.answer.trim().split("\n").filter(Boolean).slice(0, 3).join(" ").slice(0, 300);
    md += `- **${f.model}, ${f.id} (${f.kind})** \`${f.bankLine}\`: worker said **${f.got ?? "no category"}**, right answer **${f.expected}**${f.categoryOk ? `; reason graded ${f.judge}` : ""}. Worker's answer: "${firstLines}"\n`;
  }
  md += `\n### Each case\n\n| Model | Case | Kind | Expected | Worker | Reason | Tokens in / out | Worker cost |\n| --- | --- | --- | --- | --- | --- | --- | --- |\n`;
  for (const r of rows) {
    md += `| ${r.model} | ${r.id} | ${r.kind} | ${r.expected} | ${r.got ?? "none"} | ${r.categoryOk ? r.judge : "not judged"} | ${r.inTok} / ${r.outTok} | ${usd(r.cost)} |\n`;
  }
  return md + "\n";
}

let md = `# Eval report: the tiny worker on the golden set\n\nPrices read on ${PRICES_READ_ON} (src/prices.ts). The category is checked in code; only the reason goes to a judge (${JUDGE_MODEL}), and only when the category is right. Cost per job is the worker's own model calls; the judge's cost is shown separately, because it is the cost of measuring, not of doing the job.\n\n`;
md += section("Development cases (15)", rowsFrom("results.json"));
if (existsSync("results-held-out.json")) md += section("Held-out cases (5), scored separately", rowsFrom("results-held-out.json"));
md += `## Comparison and my choice\n\n_Written by the founder after reading the numbers above._\n`;
writeFileSync("eval-report.md", md);
console.log("eval-report.md written");
