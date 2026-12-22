// Prices in US dollars per million tokens (Anthropic's list prices, checked 21 December 2026).
// We need them so the loop can stop itself before it spends more than the cap.
export const PRICES: Record<string, { input: number; output: number }> = {
  "claude-opus-5-6": { input: 4, output: 20 },
  "claude-sonnet-5-6": { input: 2, output: 10 },
  "claude-haiku-5-5": { input: 0.1, output: 0.5 },
};

// The cost of one call, from the token counts the API returns with every answer.
export function callCost(model: string, inputTokens: number, outputTokens: number): number {
  const price = PRICES[model];
  // An unknown model has no price, so we refuse to guess: the cap would be meaningless.
  if (!price) throw new Error(`No price for model "${model}". Add it to src/pricing.ts.`);
  return (inputTokens * price.input + outputTokens * price.output) / 1_000_000;
}
