// Judge: a model grades only what code can't, the worker's reason, against a written rubric.
// It runs only when the code check already passed, so we never pay a judge to grade a wrong answer.
import Anthropic from "@anthropic-ai/sdk";
import { categoryFrom } from "../src/cases.js";

export const JUDGE_MODEL = "claude-opus-5-6";
const client = new Anthropic();

const RUBRIC = `You grade the reason a bookkeeping assistant gave for categorizing one bank line for a small bakery.
- sound: the reason names what the money was for, ties it to the chosen account, and claims nothing the bank line doesn't show. For REVIEW, it says clearly why a person must decide.
- weak: the category is defensible but the reason is vague, generic, or leans on an unstated guess.
- wrong: the reason contradicts the bank line, invents facts, or would mislead a bookkeeper.
Answer with the grade word on the last line, alone: sound, weak or wrong.`;

export default async function (output: string, context: { vars: { bank_line: string; expected: string } }) {
  if (categoryFrom(output) !== context.vars.expected) {
    return { pass: true, score: 0, reason: "not judged: the code check already failed" };
  }
  const response = await client.messages.create({
    model: JUDGE_MODEL,
    max_tokens: 1000,
    output_config: { effort: "low" },
    system: RUBRIC,
    messages: [
      {
        role: "user",
        content: `Bank line: ${context.vars.bank_line}\nChosen category: ${context.vars.expected}\n\nThe assistant's answer:\n${output}`,
      },
    ],
  });
  const text = response.content
    .filter((b): b is Anthropic.TextBlock => b.type === "text")
    .map((b) => b.text)
    .join("\n");
  const grade = text.trim().split(/\s+/).pop()?.toLowerCase().replace(/[^a-z]/g, "") ?? "";
  const tokensUsed = {
    prompt: response.usage.input_tokens,
    completion: response.usage.output_tokens,
    total: response.usage.input_tokens + response.usage.output_tokens,
  };
  if (grade === "sound") return { pass: true, score: 1, reason: "judge: sound", tokensUsed };
  if (grade === "weak") return { pass: true, score: 0.5, reason: "judge: weak", tokensUsed };
  return { pass: false, score: 0, reason: `judge: ${grade || "no grade"}`, tokensUsed };
}
