/**
 * RandomHelper provides static methods for generating primitive random values,
 * picking random elements, and simple random strings.
 */
export class RandomHelper {
  /**
   * Generates a random integer between min and max (inclusive).
   */
  public static getIntInRange(min: number, max: number): number {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  /**
   * Generates an alphanumeric string of a given length.
   */
  public static getRandomString(length: number): string {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    let result = '';
    for (let i = 0; i < length; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return result;
  }

  /**
   * Selects a random element from a non-empty array.
   */
  public static getRandomElement<T>(array: T[]): T {
    if (array.length === 0) {
      throw new Error('RandomHelper: Cannot retrieve element from an empty array.');
    }
    return array[Math.floor(Math.random() * array.length)];
  }
}
