@Authentication
Feature: Demo Web Shop - Authentication Suite
  As a registered customer of the Demo Web Shop
  I want to be able to securely login, logout, and manage my session
  So that I can access my account details and shopping cart

  Background:
    Given the user is on the Registration page
    And the user registers with valid user key "validMaleUser"
    And the user logs out
    And the user is on the Login page

  # ==========================================
  # POSITIVE AUTHENTICATION SCENARIOS
  # ==========================================

  @Smoke @Positive @Critical
  Scenario: Successful Login with Valid Credentials
    When the user enters email "registeredUser"
    And the user enters password "registeredUser"
    And the user clicks the Login button
    Then the user should be logged in as "registeredUser"

  @Smoke @Positive @Critical
  Scenario: Successful Logout after Login
    When the user logs in with email "registeredUser" and password "registeredUser"
    Then the user should be logged in as "registeredUser"
    When the user logs out
    Then the user should be logged out

  @Smoke @Positive
  Scenario: Login using Keyboard Navigation (Enter Key)
    When the user enters email "registeredUser"
    And the user presses the Tab key
    And the user enters password "registeredUser"
    And the user presses the Enter key
    Then the user should be logged in as "registeredUser"

  @Regression @Positive
  Scenario: Login with Remember Me Enabled
    When the user enters email "registeredUser"
    And the user enters password "registeredUser"
    And the user checks the Remember Me option
    And the user clicks the Login button
    Then the user should be logged in as "registeredUser"

  @Regression @Positive
  Scenario: Login after Logout Session Refresh
    When the user logs in with email "registeredUser" and password "registeredUser"
    And the user logs out
    And the user is on the Login page
    And the user enters email "registeredUser"
    And the user enters password "registeredUser"
    And the user clicks the Login button
    Then the user should be logged in as "registeredUser"

  # ==========================================
  # NEGATIVE AUTHENTICATION SCENARIOS
  # ==========================================

  @Regression @Negative
  Scenario Outline: Unsuccessful Login with Invalid or Empty Credentials
    When the user enters email "<email_key>"
    And the user enters password "<password_key>"
    And the user clicks the Login button
    Then a validation message "<expected_error>" should be displayed

    Examples:
      | email_key      | password_key    | expected_error                                                                                            |
      | invalidEmail   | registeredUser  | Login was unsuccessful. Please correct the errors and try again.\nNo customer account found                |
      | registeredUser | invalidPassword | Login was unsuccessful. Please correct the errors and try again.\nThe credentials provided are incorrect |
      | invalidEmail   | invalidPassword | Login was unsuccessful. Please correct the errors and try again.\nNo customer account found                |
      | blankEmail     | registeredUser  | Login was unsuccessful. Please correct the errors and try again.\nNo customer account found                |
      | registeredUser | blankPassword   | Login was unsuccessful. Please correct the errors and try again.\nThe credentials provided are incorrect |
      | blankEmail     | blankPassword   | Login was unsuccessful. Please correct the errors and try again.\nNo customer account found                |

  @Regression @Negative
  Scenario Outline: Field Validation Errors for Format and Blank Entries
    When the user enters email "<email_key>"
    And the user enters password "<password_key>"
    And the user clicks the Login button
    Then an email error "<email_error>" should be displayed

    Examples:
      | email_key     | password_key   | email_error                        |
      | invalidFormat | registeredUser | Please enter a valid email address |

  # ==========================================
  # BOUNDARY & UNICODE SCENARIOS
  # ==========================================

  @Regression @Boundary
  Scenario Outline: Login Validation with Boundary Inputs
    When the user enters email "<email_key>"
    And the user enters password "<password_key>"
    And the user clicks the Login button
    Then a validation message "Login was unsuccessful. Please correct the errors and try again." should be displayed

    Examples:
      | email_key         | password_key     |
      | unicodeCharacters | registeredUser   |
      | registeredUser    | veryLongPassword |

  # ==========================================
  # BUSINESS LOGIC & SESSION SCENARIOS
  # ==========================================

  @Regression @Session
  Scenario: Session Persistence on Browser Refresh
    When the user logs in with email "registeredUser" and password "registeredUser"
    Then the user should be logged in as "registeredUser"
    When the user refreshes the browser
    Then the user should be logged in as "registeredUser"

  @Regression @Session
  Scenario: Session Sharing Across Multiple Browser Tabs
    When the user logs in with email "registeredUser" and password "registeredUser"
    Then the user should be logged in as "registeredUser"
    When the user opens a new browser tab and navigates to the home page
    Then the user should be logged in on the new tab as "registeredUser"

  @Regression @Navigation
  Scenario: Unauthorized Access Redirection for Protected Pages
    When the user attempts to access the protected page "/customer/info"
    Then the user should be redirected to the Login page
    And the page URL should contain "ReturnUrl=%2fcustomer%2finfo"

  @Regression @Navigation
  Scenario: Redirect Back to Requested Page after Login
    When the user attempts to access the protected page "/customer/info"
    And the user enters email "registeredUser"
    And the user enters password "registeredUser"
    And the user clicks the Login button
    Then the page URL should contain "/customer/info"

  @Regression @Navigation
  Scenario: Back Button does not Re-authenticate after Logout
    When the user logs in with email "registeredUser" and password "registeredUser"
    And the user logs out
    And the user should be logged out
    When the user navigates back in browser history
    Then the user should be logged out

  # ==========================================
  # SECURITY INJECTION SCENARIOS
  # ==========================================

  @Regression @Security
  Scenario Outline: Security Injection Attempts on Login Fields
    When the user enters email "<injection_key>"
    And the user enters password "registeredUser"
    And the user clicks the Login button
    Then the user should be logged out

    Examples:
      | injection_key  |
      | sqlInjection   |
      | xssPayload     |

  # ==========================================
  # ACCESSIBILITY & FOCUS SCENARIOS
  # ==========================================

  @Regression @Accessibility
  Scenario: Login Page Initial Element Focus
    Then the email input field should have focus

  # ==========================================
  # RESPONSIVE LAYOUT SCENARIOS
  # ==========================================

  @Regression @Responsive
  Scenario Outline: Login Page Rendering on Different Viewports
    When the user resizes the viewport to "<device_size>"
    Then the email input field should be visible

    Examples:
      | device_size |
      | desktop     |
      | tablet      |
      | mobile      |
