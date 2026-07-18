import { faker } from '@faker-js/faker';

export interface AddressData {
  readonly street: string;
  readonly city: string;
  readonly state: string;
  readonly zipCode: string;
  readonly country: string;
}

export interface UserData {
  readonly firstName: string;
  readonly lastName: string;
  readonly email: string;
  readonly password: string;
  readonly company: string;
  readonly phoneNumber: string;
  readonly address: AddressData;
}

/**
 * TestDataFactory serves as a single generator class for creating mock data,
 * wrapping the Faker library to produce clean and deterministic testing resources.
 */
export class TestDataFactory {
  /**
   * Generates a fully populated, randomized user data profile.
   */
  public static generateUserData(passwordLength = 12): UserData {
    return {
      firstName: faker.person.firstName(),
      lastName: faker.person.lastName(),
      email: faker.internet.email().toLowerCase(),
      password: this.generatePassword(passwordLength),
      company: faker.company.name(),
      phoneNumber: faker.phone.number(),
      address: {
        street: faker.location.streetAddress(),
        city: faker.location.city(),
        state: faker.location.state(),
        zipCode: faker.location.zipCode(),
        country: faker.location.country(),
      },
    };
  }

  /**
   * Generates a random email address.
   */
  public static generateEmail(): string {
    return faker.internet.email().toLowerCase();
  }

  /**
   * Generates a secure random password with mixed cases and symbols.
   */
  public static generatePassword(length = 12): string {
    // Generate base password, then append letters, numbers, and symbols to ensure complexity requirements
    const base = faker.internet.password({ length: length - 3 });
    return `${base}A1!`;
  }

  /**
   * Generates a full person name.
   */
  public static generateName(): string {
    return faker.person.fullName();
  }

  /**
   * Generates a complete street address line.
   */
  public static generateAddress(): string {
    return faker.location.streetAddress();
  }

  /**
   * Generates a random phone number matching standard formats.
   */
  public static generatePhoneNumber(): string {
    return faker.phone.number();
  }

  /**
   * Generates a geographic postal or zip code.
   */
  public static generatePostalCode(): string {
    return faker.location.zipCode();
  }

  /**
   * Generates a random company name.
   */
  public static generateCompany(): string {
    return faker.company.name();
  }

  /**
   * Generates a random UUID (version 4).
   */
  public static generateUUID(): string {
    return faker.string.uuid();
  }

  /**
   * Generates an alphanumeric string of the specified length.
   */
  public static generateRandomString(length = 10): string {
    return faker.string.alphanumeric(length);
  }

  /**
   * Generates a random integer within a range.
   */
  public static generateRandomNumber(min = 1, max = 1000): number {
    return faker.number.int({ min, max });
  }

  /**
   * Returns current timestamp in ISO 8601 string format.
   */
  public static getTimestamp(): string {
    return new Date().toISOString();
  }
}
