/**
 * Code change representation parameters.
 */
export interface CodeChange {
  fileName: string;
  linesChanged: number[];
}

/**
 * Result representing impacted scenario paths.
 */
export interface ImpactAnalysisResult {
  impactedScenarios: string[];
  dependencyGraphNodesCount: number;
}
