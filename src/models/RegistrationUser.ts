export interface RegistrationUser {
  gender?: 'Male' | 'Female' | 'M' | 'F';
  firstName?: string;
  lastName?: string;
  email?: string;
  password?: string;
  confirmPassword?: string;
  expectedResult?: string;
  validationMessage?: string;
}
