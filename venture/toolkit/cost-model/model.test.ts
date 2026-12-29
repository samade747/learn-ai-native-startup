// One test per case in SPEC.md, written before model.ts exists. Test data is made up except
// PRICES, which is the real, measured step 6 price for claude-haiku-5-5.
import { describe, expect, it } from "vitest";
import { jobCost, contribution, type JobConfig, type ModelWorkItem } from "./model.js";

const work = (over: Partial<ModelWorkItem> = {}): ModelWorkItem => ({
  name: "categorize",
  itemsPerJob: 10,
  tokensInPerItem: 1600,
  tokensOutPerItem: 250,
  model: "claude-haiku-5-5",
  ...over,
});

describe("jobCost (SPEC.md cases)", () => {
  it("1. one work item, known tokens: modelCost matches hand-worked sum", () => {
    const config: JobConfig = { modelWork: [work()], review: { minutesPerJob: 0, hourlyCost: 0 } };
    // (1600 * 0.1 + 250 * 0.5) / 1_000_000 per item, times 10 items
    const perItem = (1600 * 0.1 + 250 * 0.5) / 1_000_000;
    expect(jobCost(config).modelCost).toBeCloseTo(perItem * 10, 10);
  });

  it("2. two work items: modelCost is the sum of both lines", () => {
    const categorize = work({ name: "categorize", itemsPerJob: 300 });
    const exceptions = work({ name: "exceptions", itemsPerJob: 10, tokensInPerItem: 900, tokensOutPerItem: 150 });
    const config: JobConfig = { modelWork: [categorize, exceptions], review: { minutesPerJob: 0, hourlyCost: 0 } };
    const cost = jobCost(config);
    const oneLine = (w: ModelWorkItem) => ((w.tokensInPerItem * 0.1 + w.tokensOutPerItem * 0.5) / 1_000_000) * w.itemsPerJob;
    expect(cost.modelCost).toBeCloseTo(oneLine(categorize) + oneLine(exceptions), 10);
  });

  it("3. review cost only: reviewCost = $20, modelCost = $0", () => {
    const config: JobConfig = { modelWork: [], review: { minutesPerJob: 60, hourlyCost: 20 } };
    const cost = jobCost(config);
    expect(cost.modelCost).toBe(0);
    expect(cost.reviewCost).toBeCloseTo(20, 10);
  });

  it("4. full job: totalCost = modelCost + reviewCost", () => {
    const config: JobConfig = {
      modelWork: [work({ name: "categorize", itemsPerJob: 300 }), work({ name: "exceptions", itemsPerJob: 10 })],
      review: { minutesPerJob: 60, hourlyCost: 20 },
    };
    const cost = jobCost(config);
    expect(cost.totalCost).toBeCloseTo(cost.modelCost + cost.reviewCost, 10);
  });

  it("5. contribution below cost: negative, not an error", () => {
    const config: JobConfig = { modelWork: [], review: { minutesPerJob: 30, hourlyCost: 20 } }; // reviewCost = $10
    expect(contribution(config, 8)).toBeCloseTo(-2, 10);
  });

  it("6. contribution above cost", () => {
    const config: JobConfig = { modelWork: [], review: { minutesPerJob: 10.5, hourlyCost: 20 } }; // reviewCost = $3.50
    expect(contribution(config, 8)).toBeCloseTo(4.5, 10);
  });

  it("7. unpriced model throws", () => {
    const config: JobConfig = { modelWork: [work({ model: "claude-opus-9000" })], review: { minutesPerJob: 0, hourlyCost: 0 } };
    expect(() => jobCost(config)).toThrow(/claude-opus-9000/);
  });

  it("8. changing one assumption changes only its own line", () => {
    const categorize = work({ name: "categorize", itemsPerJob: 300 });
    const exceptions = work({ name: "exceptions", itemsPerJob: 10 });
    const before = jobCost({ modelWork: [categorize, exceptions], review: { minutesPerJob: 60, hourlyCost: 20 } });
    const doubled = { ...categorize, itemsPerJob: categorize.itemsPerJob * 2 };
    const after = jobCost({ modelWork: [doubled, exceptions], review: { minutesPerJob: 60, hourlyCost: 20 } });

    const exceptionsCostOnly = (w: ModelWorkItem) => ((w.tokensInPerItem * 0.1 + w.tokensOutPerItem * 0.5) / 1_000_000) * w.itemsPerJob;
    expect(after.reviewCost).toBe(before.reviewCost);
    expect(after.modelCost - before.modelCost).toBeCloseTo(exceptionsCostOnly(categorize), 10);
  });
});
