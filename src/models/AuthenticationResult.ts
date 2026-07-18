/**
 * AuthenticationResult model representing outcome profiles of login actions.
 */
export interface AuthenticationResult {
  readonly success: boolean;
  readonly errorMessage?: string;
  readonly customerName?: string;
  readonly responseTimeMs?: number;
}
export default AuthenticationResult;
