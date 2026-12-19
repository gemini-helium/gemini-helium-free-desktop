import { createHeliumConfig } from "./heliumClient.js";
import type { ThinkingLevel } from "./thinkingLevels.js";

export interface WorkerAssignment {
  workerId: string;
  taskKind: "search" | "patch" | "verify";
  thinking: ThinkingLevel;
}

export function planParallelWorkers(repoPaths: string[]): WorkerAssignment[] {
  return repoPaths.map((path, idx) => ({
    workerId: `helium-worker-${idx + 1}`,
    taskKind: idx === 0 ? "search" : idx === repoPaths.length - 1 ? "verify" : "patch",
    thinking: idx === 0 ? "low" : "medium",
  }));
}

export function estimateTurnCostUsd(inputTokens: number, outputTokens: number): number {
  const cfg = createHeliumConfig("medium");
  return Number(
    ((inputTokens / 1_000_000) * cfg.inputCostPerMillionUsd + (outputTokens / 1_000_000) * cfg.outputCostPerMillionUsd).toFixed(5)
  );
}
