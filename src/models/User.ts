/**
 * User interface model representing account identities.
 */
export interface User {
  readonly firstName?: string;
  readonly lastName?: string;
  readonly email: string;
  readonly password?: string;
  readonly role?: string;
  readonly status?: string;
}
export default User;
