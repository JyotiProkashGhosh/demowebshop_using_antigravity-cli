/**
 * Error priority classification levels.
 */
export type PriorityLevel = 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW';

/**
 * Representation of a test failure context.
 */
export interface FailureContext {
  scenarioName: string;
  errorTrace: string;
  failedStep: string;
  durationMs: number;
}

/**
 * Priority classification result.
 */
export interface FailurePriorityResult {
  priority: PriorityLevel;
  confidenceScore: number;
  reasoning: string;
}
