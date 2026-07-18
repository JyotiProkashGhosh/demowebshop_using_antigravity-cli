import * as fs from 'fs';
import * as path from 'path';
import { logger } from '../logger/logger';

/**
 * FileHelper provides synchronous utility methods for interacting with the
 * local filesystem, ensuring paths and directories are safely created/resolved.
 */
export class FileHelper {
  /**
   * Checks if a file or directory exists.
   */
  public static exists(filePath: string): boolean {
    return fs.existsSync(filePath);
  }

  /**
   * Reads contents of a file as a string.
   */
  public static readFile(filePath: string): string {
    logger.debug(`FileHelper: Reading file ${filePath}`);
    try {
      return fs.readFileSync(filePath, 'utf-8');
    } catch (error) {
      logger.error(`FileHelper: Failed to read file ${filePath}: ${(error as Error).message}`);
      throw error;
    }
  }

  /**
   * Writes content to a file, recursively creating folders if they do not exist.
   */
  public static writeFile(filePath: string, content: string): void {
    logger.debug(`FileHelper: Writing to file ${filePath}`);
    try {
      const dir = path.dirname(filePath);
      if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
      }
      fs.writeFileSync(filePath, content, 'utf-8');
    } catch (error) {
      logger.error(`FileHelper: Failed to write file ${filePath}: ${(error as Error).message}`);
      throw error;
    }
  }

  /**
   * Safely deletes a file if it exists.
   */
  public static deleteFile(filePath: string): void {
    logger.debug(`FileHelper: Deleting file ${filePath}`);
    try {
      if (fs.existsSync(filePath)) {
        fs.unlinkSync(filePath);
      }
    } catch (error) {
      logger.error(`FileHelper: Failed to delete file ${filePath}: ${(error as Error).message}`);
      throw error;
    }
  }
}
