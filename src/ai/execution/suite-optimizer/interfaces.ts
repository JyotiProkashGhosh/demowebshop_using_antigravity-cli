/**
 * Interface representing the suite optimization parameters.
 */
export interface SuiteOptimizationRequest {
  featureFiles: string[];
  historicalFailuresCount: Record<string, number>;
  targetTimeMs: number;
}

/**
 * Interface representing optimized suite list execution suggestion.
 */
export interface SuiteOptimizationResult {
  orderedFeatures: string[];
  suggestedParallelWorkers: number;
  expectedRuntimeMs: number;
}
