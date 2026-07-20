/**
 * Test runner target parameter definitions.
 */
export interface SmartRunnerRequest {
  featurePath: string;
  maxRetryCount: number;
  enableSelfHealing: boolean;
}

/**
 * Smart runner execution outcome.
 */
export interface SmartRunnerResult {
  passed: boolean;
  attemptsUsed: number;
  healedSelectorsCount: number;
}
