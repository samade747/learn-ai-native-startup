// Prices in US dollars per million tokens (Anthropic's list prices).
// Read on: 2026-12-23 (same read as venture/toolkit/tiny-worker's eval-report.md), measured.
export const PRICES_READ_ON = "2026-12-23";
export const PRICES: Record<string, { input: number; output: number }> = {
  "claude-haiku-5-5": { input: 0.1, output: 0.5 },
  "claude-sonnet-5-6": { input: 2, output: 10 },
  "claude-opus-5-6": { input: 4, output: 20 },
};

export type ModelWorkItem = {
  readonly name: string;
  readonly itemsPerJob: number;
  readonly tokensInPerItem: number;
  readonly tokensOutPerItem: number;
  readonly model: string;
};

export type ReviewWork = {
  readonly minutesPerJob: number;
  readonly hourlyCost: number;
};

export type JobConfig = {
  readonly modelWork: readonly ModelWorkItem[];
  readonly review: ReviewWork;
};

export type JobCost = {
  readonly modelCost: number;
  readonly reviewCost: number;
  readonly totalCost: number;
};

function oneWorkItemCost(item: ModelWorkItem): number {
  const price = PRICES[item.model];
  // An unknown model has no price, so we refuse to guess: a guessed cost would make the
  // contribution meaningless. Add the real price to PRICES instead.
  if (!price) throw new Error(`No price for model "${item.model}". Add it to PRICES in model.ts.`);
  const perItem = (item.tokensInPerItem * price.input + item.tokensOutPerItem * price.output) / 1_000_000;
  return perItem * item.itemsPerJob;
}

export function jobCost(config: JobConfig): JobCost {
  const modelCost = config.modelWork.reduce((sum, item) => sum + oneWorkItemCost(item), 0);
  const reviewCost = (config.review.minutesPerJob / 60) * config.review.hourlyCost;
  return { modelCost, reviewCost, totalCost: modelCost + reviewCost };
}

export function contribution(config: JobConfig, pricePerJob: number): number {
  return pricePerJob - jobCost(config).totalCost;
}
