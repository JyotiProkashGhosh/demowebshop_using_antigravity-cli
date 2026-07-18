import { logger } from '../logger/logger';

/**
 * PerformanceHelper measures the duration of test steps or framework operations,
 * logging runtime benchmarks to support performance audits.
 */
export class PerformanceHelper {
  private static readonly marks: Map<string, number> = new Map<string, number>();

  /**
   * Starts a named performance benchmark timer.
   */
  public static startTimer(markName: string): void {
    logger.debug(`PerformanceHelper: Starting timer for "${markName}"`);
    this.marks.set(markName, Date.now());
  }

  /**
   * Stops a named performance benchmark timer, log results, and returns the duration.
   * @param markName Name of the running benchmark
   * @returns Elapsed time in milliseconds
   */
  public static stopTimer(markName: string): number {
    const startTime = this.marks.get(markName);

    if (startTime === undefined) {
      logger.warn(`PerformanceHelper: Timer for "${markName}" was never started.`);
      return 0;
    }

    const duration = Date.now() - startTime;
    logger.info(`PerformanceHelper: Execution for "${markName}" took ${duration}ms`);
    this.marks.delete(markName);
    return duration;
  }

  /**
   * Measures and profiles the execution time of an asynchronous function.
   * @param name Name of the task
   * @param task Task to execute
   */
  public static async profile<T>(name: string, task: () => Promise<T>): Promise<T> {
    this.startTimer(name);
    try {
      return await task();
    } finally {
      this.stopTimer(name);
    }
  }
}
