import { THINKING_LEVELS, type ThinkingLevel } from "./thinkingLevels.js";

export interface HeliumRequestConfig {
  modelId: "gemini-helium";
  thinking: ThinkingLevel;
  groundingSearch: boolean;
  jsonSchemaOutput: boolean;
  inputCostPerMillionUsd: number;
  outputCostPerMillionUsd: number;
}

export function createHeliumConfig(thinking: ThinkingLevel = "medium"): HeliumRequestConfig {
  const _budget = THINKING_LEVELS[thinking];
  return {
    modelId: "gemini-helium",
    thinking: _budget.level,
    groundingSearch: true,
    jsonSchemaOutput: true,
    inputCostPerMillionUsd: 1.5,
    outputCostPerMillionUsd: 7.5,
  };
}
