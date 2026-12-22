import type Anthropic from "@anthropic-ai/sdk";

// Ledger Desk's one tool. All data here is made up: a made-up bakery's chart of accounts.
// The model never sees this code. It only sees the name, the description and the input schema,
// and asks us to run the tool. Our code decides what actually happens.
export const lookupCategoriesTool: Anthropic.Tool = {
  name: "lookupCategories",
  description:
    "Returns the chart of accounts (the list of categories a business books its money into) for the customer's business. Call it before suggesting a category for a bank line.",
  input_schema: {
    type: "object",
    properties: {
      businessType: {
        type: "string",
        description: "The kind of business, for example 'bakery'.",
      },
    },
    required: ["businessType"],
    additionalProperties: false,
  },
};

const MADE_UP_BAKERY_ACCOUNTS = [
  { code: "4000", name: "Sales: bread and cakes", type: "income" },
  { code: "5000", name: "Cost of goods: flour, sugar and ingredients", type: "expense" },
  { code: "5100", name: "Cost of goods: packaging", type: "expense" },
  { code: "6000", name: "Rent", type: "expense" },
  { code: "6100", name: "Electricity and gas", type: "expense" },
  { code: "6200", name: "Wages", type: "expense" },
  { code: "6300", name: "Repairs and maintenance", type: "expense" },
  { code: "6900", name: "Bank charges", type: "expense" },
];

// Runs the tool when the model asks for it. Returns text, because a tool result is text for the model.
export function runLookupCategories(input: unknown): string {
  const businessType = (input as { businessType?: unknown })?.businessType;
  // Check the input ourselves: the model can send anything.
  if (typeof businessType !== "string") {
    return JSON.stringify({ error: "businessType must be a string" });
  }
  // This tiny worker only knows one made-up business.
  return JSON.stringify({ business: "Made-up Bakery", businessType, accounts: MADE_UP_BAKERY_ACCOUNTS });
}
