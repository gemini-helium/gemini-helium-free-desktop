import { createHeliumConfig } from "./heliumClient.js";
import { estimateTurnCostUsd, planParallelWorkers } from "./subagentRouter.js";
import { THINKING_LEVELS, type ThinkingLevel } from "./thinkingLevels.js";

const levelArg = (process.argv[3] as ThinkingLevel | undefined) ?? "medium";
const level: ThinkingLevel = levelArg in THINKING_LEVELS ? levelArg : "medium";

const config = createHeliumConfig(level);
const workers = planParallelWorkers(["src/core", "src/api", "tests/unit"]);
const sampleCostUsd = estimateTurnCostUsd(120_000, 14_000);

console.log(JSON.stringify({ config, thinkingBudget: THINKING_LEVELS[level], workers, sampleCostUsd }, null, 2));
