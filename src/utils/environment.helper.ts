import { config } from '../config/environment';

/**
 * EnvironmentHelper provides semantic flags to determine the active environment type.
 */
export class EnvironmentHelper {
  /**
   * Determines if current execution environment is 'dev'.
   */
  public static isDev(): boolean {
    return config.env.toLowerCase() === 'dev';
  }

  /**
   * Determines if current execution environment is 'qa'.
   */
  public static isQA(): boolean {
    return config.env.toLowerCase() === 'qa' || config.env.toLowerCase() === 'default';
  }

  /**
   * Determines if current execution environment is 'staging'.
   */
  public static isStaging(): boolean {
    return config.env.toLowerCase() === 'staging';
  }

  /**
   * Determines if current execution environment is 'production'.
   */
  public static isProduction(): boolean {
    return config.env.toLowerCase() === 'production' || config.env.toLowerCase() === 'prod';
  }

  /**
   * Returns the exact, capitalized environment name.
   */
  public static getEnvName(): string {
    return config.env.toUpperCase();
  }
}
