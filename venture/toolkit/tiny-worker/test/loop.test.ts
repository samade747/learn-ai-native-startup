import { describe, expect, it } from "vitest";
import { existsSync, readFileSync } from "node:fs";
import type Anthropic from "@anthropic-ai/sdk";
import { runWorker, type CallModel } from "../src/loop.js";
import fixtures from "./fixtures/made-up-answers.json" with { type: "json" };

const MODEL = "claude-opus-5-6";
const TASK = "Suggest a category for the bank line 'METRO FLOUR SUPPLY 4,250.00 DR' and say why.";

// A fake model: returns recorded answers in order, and records what we sent it. No key, no network.
function replay(answers: unknown[]) {
  const requests: Anthropic.MessageCreateParamsNonStreaming[] = [];
  let i = 0;
  const callModel: CallModel = async (request) => {
    requests.push(structuredClone(request));
    const next = answers[Math.min(i++, answers.length - 1)]; // past the end, keep repeating the last one
    return structuredClone(next) as Anthropic.Message;
  };
  return { callModel, requests };
}

describe("tiny worker loop", () => {
  it("calls the tool once with the right input, then stops on the model's answer", async () => {
    const { callModel, requests } = replay([fixtures.asksForTool, fixtures.answers]);
    const result = await runWorker({ task: TASK, model: MODEL, callModel });

    expect(result.stop).toBe("answer");
    expect(result.answer).toContain("5000");
    const toolCalls = result.trace.flatMap((t) => t.toolCalls);
    expect(toolCalls).toEqual([{ name: "lookupCategories", input: { businessType: "bakery" } }]);
    // The second call carried the tool's result back to the model.
    const lastMessage = requests[1]!.messages.at(-1)!;
    expect(JSON.stringify(lastMessage.content)).toContain("Made-up Bakery");
  });

  it("stops at the turn cap with a clear reason when the model keeps asking for the tool", async () => {
    const { callModel, requests } = replay([fixtures.asksForTool]); // asks for the tool forever
    const result = await runWorker({ task: TASK, model: MODEL, callModel, maxTurns: 5 });

    expect(result.stop).toBe("turn_cap");
    expect(requests).toHaveLength(5);
    expect(result.trace).toHaveLength(5);
  });

  it("stops at the dollar cap before spending more", async () => {
    // One call of 10,000 input and 1,000 output tokens costs $0.06 on this model: over the 5-cent cap.
    const { callModel, requests } = replay([fixtures.expensiveToolAsk]);
    const result = await runWorker({ task: TASK, model: MODEL, callModel, maxCostUsd: 0.05 });

    expect(result.stop).toBe("cost_cap");
    expect(requests).toHaveLength(1);
    expect(result.totalCostUsd).toBeCloseTo(0.06, 5);
  });

  it("writes tokens and cost for every call into the trace", async () => {
    const { callModel } = replay([fixtures.asksForTool, fixtures.answers]);
    const result = await runWorker({ task: TASK, model: MODEL, callModel });
    // 650 in and 60 out, then 900 in and 80 out, at $4 and $20 per million tokens.
    expect(result.trace.map((t) => t.costUsd)).toEqual([0.0038, 0.0052]);
    expect(result.totalCostUsd).toBeCloseTo(0.009, 6);
  });

  // Replays the answers saved from your one real run (`npm start`), once that file exists.
  const recordedPath = new URL("./fixtures/recorded-run.json", import.meta.url);
  it.runIf(existsSync(recordedPath))("replays my real run with no key and gets the same stop", async () => {
    const recorded = JSON.parse(readFileSync(recordedPath, "utf8")) as Anthropic.Message[];
    const { callModel } = replay(recorded);
    const result = await runWorker({ task: TASK, model: recorded[0]!.model, callModel });
    expect(result.stop).toBe("answer");
    expect(result.trace.flatMap((t) => t.toolCalls.map((c) => c.name))).toContain("lookupCategories");
  });
});
