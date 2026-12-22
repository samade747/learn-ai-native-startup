import type Anthropic from "@anthropic-ai/sdk";
import { callCost } from "./pricing.js";
import { lookupCategoriesTool, runLookupCategories } from "./tools.js";

// One model call. Passed in from outside so a test can replay recorded answers with no key and no network.
export type CallModel = (request: Anthropic.MessageCreateParamsNonStreaming) => Promise<Anthropic.Message>;

// One line of the trace: what each call cost and how long it took.
export interface TraceEntry {
  turn: number;
  stopReason: string | null;
  toolCalls: { name: string; input: unknown }[];
  inputTokens: number;
  outputTokens: number;
  costUsd: number;
  ms: number;
}

// Why the loop stopped. Exactly one of these, always.
export type LoopStop = "answer" | "turn_cap" | "cost_cap" | "refusal" | "unexpected_stop";

export interface WorkerResult {
  stop: LoopStop;
  answer: string;
  totalCostUsd: number;
  trace: TraceEntry[];
}

export interface WorkerOptions {
  task: string;
  model: string;
  callModel: CallModel;
  maxTurns?: number; // the turn cap: a confused loop can't run forever
  maxCostUsd?: number; // the dollar cap: a confused loop can't spend without end
}

const SYSTEM =
  "You are Ledger Desk's bookkeeping assistant for a small business. " +
  "Suggest a category from the business's own chart of accounts, never one you made up, and say why in two or three sentences. " +
  "If you are not sure, say so: a qualified accountant reviews your suggestion.";

export async function runWorker(opts: WorkerOptions): Promise<WorkerResult> {
  const maxTurns = opts.maxTurns ?? 5;
  const maxCostUsd = opts.maxCostUsd ?? 0.05;
  // The whole conversation so far. The model has no memory: we send all of it on every call.
  const messages: Anthropic.MessageParam[] = [{ role: "user", content: opts.task }];
  const trace: TraceEntry[] = [];
  let totalCostUsd = 0;

  for (let turn = 1; turn <= maxTurns; turn++) {
    const started = Date.now();
    const response = await opts.callModel({
      model: opts.model,
      max_tokens: 2000,
      system: SYSTEM,
      tools: [lookupCategoriesTool],
      output_config: { effort: "low" }, // a simple task: low effort keeps tokens, and cost, down
      messages,
    });

    // Record the cost of this call before doing anything else with it.
    const cost = callCost(opts.model, response.usage.input_tokens, response.usage.output_tokens);
    totalCostUsd += cost;
    const toolUses = response.content.filter((b): b is Anthropic.ToolUseBlock => b.type === "tool_use");
    trace.push({
      turn,
      stopReason: response.stop_reason,
      toolCalls: toolUses.map((t) => ({ name: t.name, input: t.input })),
      inputTokens: response.usage.input_tokens,
      outputTokens: response.usage.output_tokens,
      costUsd: cost,
      ms: Date.now() - started,
    });

    const text = response.content
      .filter((b): b is Anthropic.TextBlock => b.type === "text")
      .map((b) => b.text)
      .join("\n");

    // Stop 1: the model answered. This is the normal, happy end.
    if (response.stop_reason === "end_turn") return { stop: "answer", answer: text, totalCostUsd, trace };
    // The model declined the request. Stop and say so; never pretend it answered.
    if (response.stop_reason === "refusal") return { stop: "refusal", answer: text, totalCostUsd, trace };
    // Anything else that isn't a tool request (for example max_tokens) is a stop we didn't plan for.
    if (response.stop_reason !== "tool_use") return { stop: "unexpected_stop", answer: text, totalCostUsd, trace };

    // Stop 2: the dollar cap. Checked before we run tools and call again.
    if (totalCostUsd >= maxCostUsd) return { stop: "cost_cap", answer: text, totalCostUsd, trace };

    // The model wants a tool. Keep its turn in the conversation exactly as it came back...
    messages.push({ role: "assistant", content: response.content });
    // ...run every tool it asked for, and send all the results back in one message.
    const results: Anthropic.ToolResultBlockParam[] = toolUses.map((t) =>
      t.name === "lookupCategories"
        ? { type: "tool_result", tool_use_id: t.id, content: runLookupCategories(t.input) }
        : { type: "tool_result", tool_use_id: t.id, content: `Unknown tool ${t.name}`, is_error: true },
    );
    messages.push({ role: "user", content: results });
  }

  // Stop 3: the turn cap. The model kept asking for tools and never answered.
  return { stop: "turn_cap", answer: "", totalCostUsd, trace };
}
