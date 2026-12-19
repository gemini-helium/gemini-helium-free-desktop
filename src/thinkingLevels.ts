export type ThinkingLevel = "minimal" | "low" | "medium" | "high" | "extra_high";

export interface ThinkingBudget {
  level: ThinkingLevel;
  maxReasoningTokens: number;
  targetUseCase: string;
}

export const THINKING_LEVELS: Record<ThinkingLevel, ThinkingBudget> = {
  minimal: { level: "minimal", maxReasoningTokens: 512, targetUseCase: "Latency-sensitive routing and quick classification" },
  low: { level: "low", maxReasoningTokens: 2048, targetUseCase: "Fast single-file edits and tool calls" },
  medium: { level: "medium", maxReasoningTokens: 8192, targetUseCase: "Repository mapping and multi-step coding" },
  high: { level: "high", maxReasoningTokens: 24576, targetUseCase: "Complex debugging and parallel subagent reviews" },
  extra_high: { level: "extra_high", maxReasoningTokens: 49152, targetUseCase: "Deep architectural refactors and synthesis" },
};
