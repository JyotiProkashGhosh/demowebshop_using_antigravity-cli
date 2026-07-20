import { ValidationMessage } from './ValidationMessage';

export interface RegistrationResult {
  readonly success: boolean;
  readonly message?: string;
  readonly validationMessages?: ValidationMessage;
}
export default RegistrationResult;
