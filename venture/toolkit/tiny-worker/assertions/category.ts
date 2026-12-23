// Code check: the category the worker chose must be exactly the expected one. No model involved.
import { categoryFrom } from "../src/cases.js";

export default function (output: string, context: { vars: { expected: string } }) {
  const got = categoryFrom(output);
  const expected = context.vars.expected;
  const pass = got === expected;
  return {
    pass,
    score: pass ? 1 : 0,
    reason: pass ? `category ${got} is right` : `category ${got ?? "missing"}, expected ${expected}`,
  };
}
