import { logger } from '../logger/logger';
import { WaitHelper } from './wait.helper';

/**
 * RetryHelper wraps flaky asynchronous functions to execute multiple times
 * before propagating the error, incorporating exponential backoff delays.
 */
export class RetryHelper {
  /**
   * Retries an asynchronous function until it succeeds or reaches the max retries limit.
   * @param action Async task function
   * @param retries Maximum retry attempts (default: 3)
   * @param initialDelayMs Initial delay before the first retry in milliseconds (default: 1000)
   * @param backoffFactor Multiplier for delay growth (default: 2)
   */
  public static async execute<T>(
    action: () => Promise<T>,
    retries = 3,
    initialDelayMs = 1000,
    backoffFactor = 2
  ): Promise<T> {
    let lastError: Error | null = null;
    let currentDelay = initialDelayMs;

    for (let attempt = 1; attempt <= retries; attempt++) {
      try {
        if (attempt > 1) {
          logger.info(`RetryHelper: Retrying action (Attempt ${attempt}/${retries})`);
        }
        return await action();
      } catch (error) {
        lastError = error as Error;
        logger.warn(`RetryHelper: Attempt ${attempt}/${retries} failed: ${lastError.message}`);

        if (attempt < retries) {
          logger.debug(`RetryHelper: Waiting ${currentDelay}ms before retry...`);
          await WaitHelper.forTimeout(currentDelay);
          currentDelay *= backoffFactor;
        }
      }
    }

    logger.error(`RetryHelper: Action failed after ${retries} attempts.`);
    throw lastError || new Error(`RetryHelper: Failed after ${retries} attempts.`);
  }
}
