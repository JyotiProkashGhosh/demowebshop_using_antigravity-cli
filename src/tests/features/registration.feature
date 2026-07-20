@Registration
Feature: Demo Web Shop - Registration Suite
  As a new customer of the Demo Web Shop
  I want to be able to register a new account
  So that I can access personalized shopping features and place orders

  Background:
    Given the user is on the Registration page

  # ==========================================
  # POSITIVE REGISTRATION SCENARIOS (Smoke & Regression)
  # ==========================================

  @Smoke @Positive @Critical
  Scenario: Successful Registration with Valid Male User Details
    When the user fills the registration form with user key "validMaleUser"
    And the user submits the registration form
    Then the account should be created successfully

  @Smoke @Positive @Critical
  Scenario: Successful Registration with Valid Female User Details
    When the user fills the registration form with user key "validFemaleUser"
    And the user submits the registration form
    Then the account should be created successfully

  @Regression @Positive
  Scenario: Successful Registration with All Fields
    When the user fills the registration form with user key "allFieldsUser"
    And the user submits the registration form
    Then the account should be created successfully

  @Smoke @Positive @Critical @DataDriven
  Scenario: Successful Registration with Random User via Faker
    When the user registers with a random user
    Then the user should be logged in as the registered user

  @Regression @Positive
  Scenario: Successful Registration and Logout Flow
    When the user registers and logs out with a random user
    Then the user should be logged out

  @Regression @Positive
  Scenario: Successful Registration and Continue Navigation
    When the user registers with user key "validMaleUser" and then continues
    Then the page URL should contain "/"

  # ==========================================
  # NEGATIVE REGISTRATION SCENARIOS (Field validations & Format errors)
  # ==========================================

  @Regression @Negative @Critical
  Scenario Outline: Registration Field Validation Errors for Blank Inputs
    When the user fills the registration form with user key "<invalid_user_key>"
    And the user submits the registration form
    Then a first name validation error "<fn_error>" should appear on the registration page
    And a last name validation error "<ln_error>" should appear on the registration page
    And an email validation error "<email_error>" should appear on the registration page
    And a password validation error "<pass_error>" should appear on the registration page
    And a confirm password validation error "<confirm_error>" should appear on the registration page

    Examples:
      | invalid_user_key | fn_error                 | ln_error                 | email_error              | pass_error               | confirm_error            |
      | blankFirstName   | First name is required.  |                          |                          |                          |                          |
      | blankLastName    |                          | Last name is required.   |                          |                          |                          |
      | blankEmail       |                          |                          | Email is required.       |                          |                          |
      | blankPassword    |                          |                          |                          | Password is required.    | The password and confirmation password do not match. |
      | blankConfirmPassword |                      |                          |                          |                          | Password is required.    |

  @Regression @Negative
  Scenario: Registration Validation Error for Password Mismatch
    When the user fills the registration form with user key "passwordMismatch"
    And the user submits the registration form
    Then a confirm password validation error "The password and confirmation password do not match." should appear on the registration page

  @Regression @Negative
  Scenario: Registration Validation Error for Password Too Short
    When the user fills the registration form with user key "passwordTooShort"
    And the user submits the registration form
    Then a password validation error "The password should have at least 6 characters." should appear on the registration page

  @Regression @Negative
  Scenario: Registration Validation Error for Invalid Email Address
    When the user fills the registration form with user key "invalidEmail"
    And the user submits the registration form
    Then an email validation error "Wrong email" should appear on the registration page

  @Smoke @Negative @Critical
  Scenario: Registration Validation Error for Duplicate Email Address
    When the user fills the registration form with user key "duplicateUser"
    And the user submits the registration form
    Then the registration validation summary "The specified email already exists" should appear

  @Regression @Negative @DataDriven
  Scenario Outline: Registration Field Validation with Bad Email Formats
    When the user fills the registration form with user key "<bad_email_key>"
    And the user submits the registration form
    Then an email validation error "Wrong email" should appear on the registration page

    Examples:
      | bad_email_key |
      | emailNoAt |
      | emailSpecialChars |
      | emailNoUsername |
      | emailWithFriendlyName |
      | emailNoAtAndNoDot |

  # ==========================================
  # BOUNDARY & UNICODE SCENARIOS
  # ==========================================

  @Regression @Boundary
  Scenario Outline: Registration Validation with Name Boundary Inputs
    When the user fills the registration form with user key "<boundary_user_key>"
    And the user submits the registration form
    Then the account should be created successfully

    Examples:
      | boundary_user_key |
      | unicodeUser        |
      | specialCharUser    |
      | mixedCaseEmailUser |

  @Regression @Boundary
  Scenario: Registration Validation with Very Long Name Input
    When the user fills the registration form with user key "veryLongFirstName"
    And the user submits the registration form
    Then the account should be created successfully

  # ==========================================
  # SECURITY & INPUT SANITIZATION SCENARIOS
  # ==========================================

  @Regression @Security
  Scenario: Registration Form Protection Against SQL Injection
    When the user fills the registration form with user key "sqlInjectionUser"
    And the user submits the registration form
    Then the account should be created successfully

  @Regression @Security
  Scenario: Registration Form Protection Against XSS Script Injection
    When the user fills the registration form with user key "xssPayloadUser"
    And the user submits the registration form
    Then the registration should not succeed

  @Regression @Security
  Scenario: Registration Script Injection Validation in Password Field (XSS Block)
    When the user fills the registration form with user key "passwordXss"
    And the user submits the registration form
    Then the registration should not succeed

  @Regression @Security
  Scenario: Registration SQL Injection Validation in Password Field (Allowed/Safe)
    When the user fills the registration form with user key "passwordSqlInjection"
    And the user submits the registration form
    Then the account should be created successfully

  # ==========================================
  # ACCESSIBILITY & VIEWPORT SCENARIOS
  # ==========================================

  @Regression @Accessibility
  Scenario: Accessibility Keyboard Tab Focus Order
    When the user focuses the first name input field
    And the user presses the Tab key
    Then the last name input field should have focus
    When the user presses the Tab key
    Then the registration email input field should have focus

  @Regression @Responsive
  Scenario Outline: Registration Page Layout Responsiveness
    When the user resizes the viewport to "<viewport_size>"
    Then the registration fields should be empty

    Examples:
      | viewport_size |
      | desktop       |
      | tablet        |
      | mobile        |
