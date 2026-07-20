/**
 * Risk criteria configurations.
 */
export interface RiskCriteria {
  modifiedFiles: string[];
  historicalFlakyRatio: number;
}

/**
 * Result representing high-risk scenario lists.
 */
export interface RiskSelectionResult {
  selectedScenarios: string[];
  selectionReason: string;
}
