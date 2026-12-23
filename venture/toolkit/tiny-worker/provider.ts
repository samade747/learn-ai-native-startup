// The tiny worker from step 2 as a Promptfoo custom provider.
// Promptfoo calls callApi() once per case; we run the real worker loop and hand back
// its answer, its tokens and its cost, worked out from src/pricing.ts.
import Anthropic from "@anthropic-ai/sdk";
import { runWorker } from "./src/loop.js";

const client = new Anthropic(); // reads ANTHROPIC_API_KEY from the environment (.env), never from a file in Git

// The case's own request, plus the answer format the code check reads.
export function taskFor(input: string): string {
  return (
    `${input} ` +
    "If no account in the chart fits, or you can't tell what the money was for, don't guess: answer REVIEW so a person decides. " +
    "End your answer with exactly one line: 'Category: <account code>' or 'Category: REVIEW'."
  );
}

export default class TinyWorkerProvider {
  private model: string;
  constructor(options: { id?: string; config?: { model?: string } }) {
    this.model = options.config?.model ?? "claude-haiku-5-5";
  }
  id(): string {
    return `tiny-worker:${this.model}`;
  }
  async callApi(prompt: string) {
    const result = await runWorker({
      task: taskFor(prompt.trim()),
      model: this.model,
      callModel: (request) => client.messages.create(request),
    });
    const input = result.trace.reduce((s, t) => s + t.inputTokens, 0);
    const output = result.trace.reduce((s, t) => s + t.outputTokens, 0);
    return {
      output: result.answer,
      cost: result.totalCostUsd,
      tokenUsage: { prompt: input, completion: output, total: input + output, numRequests: result.trace.length },
      metadata: { stop: result.stop, calls: result.trace.length },
    };
  }
}
