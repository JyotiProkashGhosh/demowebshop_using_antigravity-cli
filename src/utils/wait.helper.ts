import { logger } from '../logger/logger';

/**
 * WaitHelper provides static utility methods for pausing execution
 * and waiting for arbitrary conditions or timeouts.
 */
export class WaitHelper {
  /**
   * Pauses test execution for a specified duration.
   * @param ms Timeout duration in milliseconds
   */
  public static async forTimeout(ms: number): Promise<void> {
    logger.debug(`WaitHelper: Waiting for ${ms}ms`);
    return new Promise((resolve) => setTimeout(resolve, ms));
  }

  /**
   * Periodically polls a condition function until it returns true or times out.
   * @param conditionFn Function returning a boolean or boolean promise
   * @param timeoutMs Maximum wait time in milliseconds (default: 10000)
   * @param pollIntervalMs Interval between checks in milliseconds (default: 200)
   */
  public static async forCondition(
    conditionFn: () => boolean | Promise<boolean>,
    timeoutMs = 10000,
    pollIntervalMs = 200
  ): Promise<void> {
    logger.debug(`WaitHelper: Waiting for condition (Timeout: ${timeoutMs}ms)`);
    const start = Date.now();

    while (Date.now() - start < timeoutMs) {
      try {
        if (await conditionFn()) {
          return;
        }
      } catch (err) {
        logger.debug(`WaitHelper: Condition function threw error, retrying: ${(err as Error).message}`);
      }
      await this.forTimeout(pollIntervalMs);
    }

    throw new Error(`WaitHelper: Condition was not met within ${timeoutMs}ms`);
  }
}
