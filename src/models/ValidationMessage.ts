export interface ValidationMessage {
  readonly firstName?: string;
  readonly lastName?: string;
  readonly email?: string;
  readonly password?: string;
  readonly confirmPassword?: string;
  readonly summary?: string;
}
export default ValidationMessage;
