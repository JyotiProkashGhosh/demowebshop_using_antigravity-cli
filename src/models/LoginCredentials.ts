/**
 * LoginCredentials interface model representing authentication payloads.
 */
export interface LoginCredentials {
  readonly email: string;
  readonly password?: string;
  readonly rememberMe?: boolean;
}
export default LoginCredentials;
