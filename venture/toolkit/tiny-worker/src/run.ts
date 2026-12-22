// One real run: needs ANTHROPIC_API_KEY in .env. Writes trace.json and saves the model's answers
// as a recorded fixture, so the tests can replay this exact run with no key and no cost.
import Anthropic from "@anthropic-ai/sdk";
import { writeFileSync } from "node:fs";
import { runWorker } from "./loop.js";

const TASK = "Suggest a category for the bank line 'METRO FLOUR SUPPLY 4,250.00 DR' and say why. The business is a bakery.";
const model = process.env.MODEL ?? "claude-opus-5-6";
const client = new Anthropic(); // reads ANTHROPIC_API_KEY from the environment, never from this file

const recorded: Anthropic.Message[] = [];
const result = await runWorker({
  task: TASK,
  model,
  callModel: async (request) => {
    const response = await client.messages.create(request);
    recorded.push(response); // keep the real answer for the tests
    return response;
  },
});

writeFileSync("trace.json", JSON.stringify({ task: TASK, model, ...result }, null, 2) + "\n");
writeFileSync("test/fixtures/recorded-run.json", JSON.stringify(recorded, null, 2) + "\n");

for (const t of result.trace) {
  const tools = t.toolCalls.map((c) => `${c.name}(${JSON.stringify(c.input)})`).join(", ") || "none";
  console.log(`turn ${t.turn}: stop=${t.stopReason} tools=${tools} in=${t.inputTokens} out=${t.outputTokens} $${t.costUsd.toFixed(5)} ${t.ms}ms`);
}
console.log(`\nStopped because: ${result.stop}. Total cost: $${result.totalCostUsd.toFixed(5)}\n`);
console.log(result.answer);
