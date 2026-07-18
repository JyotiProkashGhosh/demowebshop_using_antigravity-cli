import { FileHelper } from './file.helper';
import { logger } from '../logger/logger';

/**
 * JsonHelper provides utilities for robust JSON operations including
 * reading, parsing, serializing, and writing JSON objects.
 */
export class JsonHelper {
  /**
   * Safely parses a JSON string.
   */
  public static parse<T>(jsonString: string): T {
    try {
      return JSON.parse(jsonString) as T;
    } catch (error) {
      logger.error(`JsonHelper: Failed to parse JSON string: ${(error as Error).message}`);
      throw error;
    }
  }

  /**
   * Serializes an object to a formatted JSON string.
   */
  public static stringify(value: unknown, space = 2): string {
    return JSON.stringify(value, null, space);
  }

  /**
   * Reads a file and parses its contents as a JSON object.
   */
  public static readJsonFile<T>(filePath: string): T {
    const content = FileHelper.readFile(filePath);
    return this.parse<T>(content);
  }

  /**
   * Serializes an object to a JSON file.
   */
  public static writeJsonFile(filePath: string, data: unknown): void {
    const content = this.stringify(data);
    FileHelper.writeFile(filePath, content);
  }
}
