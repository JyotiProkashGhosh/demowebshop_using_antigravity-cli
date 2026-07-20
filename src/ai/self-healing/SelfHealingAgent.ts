import { Page, Locator } from 'playwright';
import { logger } from '../../logger/logger';
import * as fs from 'fs';
import * as path from 'path';

export interface HealedLocatorRecord {
  timestamp: string;
  pageName: string;
  originalLocator: string;
  healedLocator: string;
  action: string;
  status: 'SUCCESS' | 'FAILED';
}

/**
 * SelfHealingAgent provides AI & heuristic-driven locator recovery mechanisms.
 * When a primary locator fails at runtime (e.g., due to DOM refactoring or attribute changes),
 * the agent intercepts the failure, evaluates candidate fallback locators, executes the action,
 * and logs an actionable repair report.
 */
export class SelfHealingAgent {
  private static healingLogPath = path.join(process.cwd(), 'reports', 'self-healing', 'healed-locators.json');

  /**
   * Attempts to execute a Playwright action using a primary locator.
   * If the primary locator fails, it evaluates fallback locators iteratively to heal the execution.
   *
   * @param page Active Playwright Page instance
   * @param primaryLocator Primary locator to attempt first
   * @param fallbackCandidates Array of alternative locators (e.g. getByRole, getByLabel, CSS)
   * @param action Action callback to perform on the resolved locator
   * @param contextInfo Metadata for logging (pageName, elementName, actionName)
   */
  public static async healAndExecute(
    page: Page,
    primaryLocator: Locator,
    fallbackCandidates: Locator[],
    action: (target: Locator) => Promise<void>,
    contextInfo: { pageName: string; elementName: string; actionName: string }
  ): Promise<void> {
    try {
      // 1. Try primary locator first
      await action(primaryLocator);
      logger.debug(`SelfHealingAgent: Primary locator for "${contextInfo.elementName}" succeeded.`);
    } catch (primaryError) {
      logger.warn(
        `SelfHealingAgent: Primary locator for "${contextInfo.elementName}" on page "${contextInfo.pageName}" failed: ${(primaryError as Error).message}`
      );
      logger.info('SelfHealingAgent: Triggering Self-Healing Locator Engine...');

      // 2. Iterate through fallback candidate locators
      let healedSuccessfully = false;
      for (let i = 0; i < fallbackCandidates.length; i++) {
        const candidate = fallbackCandidates[i];
        try {
          const isVisible = await candidate.isVisible({ timeout: 2000 }).catch(() => false);
          if (isVisible) {
            logger.info(
              `SelfHealingAgent: Candidate fallback #${i + 1} resolved element for "${contextInfo.elementName}". Executing action...`
            );
            await action(candidate);
            healedSuccessfully = true;

            // Log successful self-healing event
            this.recordHealingEvent({
              timestamp: new Date().toISOString(),
              pageName: contextInfo.pageName,
              originalLocator: primaryLocator.toString(),
              healedLocator: candidate.toString(),
              action: contextInfo.actionName,
              status: 'SUCCESS',
            });
            break;
          }
        } catch {
          // Candidate failed, proceed to next fallback
        }
      }

      // 3. Fallback heuristic matching via DOM inspection if candidates fail
      if (!healedSuccessfully) {
        logger.info('SelfHealingAgent: Candidate fallbacks exhausted. Inspecting DOM for text matching...');
        try {
          const textMatchedLocator = page.getByText(contextInfo.elementName, { exact: false }).first();
          if (await textMatchedLocator.isVisible({ timeout: 2000 })) {
            await action(textMatchedLocator);
            healedSuccessfully = true;
            this.recordHealingEvent({
              timestamp: new Date().toISOString(),
              pageName: contextInfo.pageName,
              originalLocator: primaryLocator.toString(),
              healedLocator: textMatchedLocator.toString(),
              action: contextInfo.actionName,
              status: 'SUCCESS',
            });
          }
        } catch {
          // Heuristic text match failed
        }
      }

      // If all healing attempts fail, rethrow original error
      if (!healedSuccessfully) {
        logger.error(`SelfHealingAgent: All self-healing recovery attempts failed for "${contextInfo.elementName}".`);
        throw primaryError;
      }
    }
  }

  /**
   * Records self-healing event details to disk for post-test analysis and AST auto-repair suggestions.
   */
  private static recordHealingEvent(record: HealedLocatorRecord): void {
    try {
      const dir = path.dirname(this.healingLogPath);
      if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
      }

      let existingRecords: HealedLocatorRecord[] = [];
      if (fs.existsSync(this.healingLogPath)) {
        const fileData = fs.readFileSync(this.healingLogPath, 'utf-8');
        existingRecords = JSON.parse(fileData);
      }

      existingRecords.push(record);
      fs.writeFileSync(this.healingLogPath, JSON.stringify(existingRecords, null, 2));
      logger.info(`SelfHealingAgent: Saved self-healing event report to ${this.healingLogPath}`);
    } catch (error) {
      logger.error(`SelfHealingAgent: Failed to record healing event: ${(error as Error).message}`);
    }
  }
}
export default SelfHealingAgent;
