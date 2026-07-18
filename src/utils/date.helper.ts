/**
 * DateHelper provides utility methods for date manipulations, parsing,
 * formatting, and timestamp generation.
 */
export class DateHelper {
  /**
   * Generates a string timestamp of the current date and time.
   */
  public static getCurrentTimestamp(): string {
    return new Date().toISOString();
  }

  /**
   * Formats a date using simple template replacement (YYYY, MM, DD).
   * @param date Date object to format
   * @param format Formatting string (e.g. 'YYYY-MM-DD')
   */
  public static getFormattedDate(date = new Date(), format = 'YYYY-MM-DD'): string {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');

    return format.replace('YYYY', String(year)).replace('MM', month).replace('DD', day);
  }

  /**
   * Adds or subtracts days to/from a given date.
   */
  public static addDays(date: Date, days: number): Date {
    const result = new Date(date);
    result.setDate(result.getDate() + days);
    return result;
  }

  /**
   * Compares two dates and returns the difference in milliseconds.
   */
  public static getDifferenceInMs(date1: Date, date2: Date): number {
    return Math.abs(date1.getTime() - date2.getTime());
  }
}
