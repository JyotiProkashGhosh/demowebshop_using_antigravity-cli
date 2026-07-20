@Product @EmailFriend
Feature: Demo Web Shop - Email Friend Product details
  As a customer of the Demo Web Shop
  I want to share product links with my friends via email
  So that they can view items I like

  Background:
    Given the user is on the Registration page
    When the user registers with valid user key "validMaleUser"
    And the user is on the Product page for "computingBook"

  # ==========================================
  # POSITIVE EMAIL SHARING
  # ==========================================

  @Smoke @Positive @Critical
  Scenario: Send Product Link to Friend with Valid Details
    When the user emails a friend with details key "validEmailFriend"
    Then the email friend message should be sent successfully

  # ==========================================
  # NEGATIVE EMAIL FIELD VALIDATIONS
  # ==========================================

  @Regression @Negative @Critical
  Scenario Outline: Email Friend Form Error validations
    When the user emails a friend with details key "<invalid_key>"
    Then an email validation error containing "<expected_message>" should appear on the email friend page

    Examples:
      | invalid_key        | expected_message  |
      | invalidFriendEmail | Wrong email       |
      | invalidYourEmail   | Wrong email       |
      | blankEmails        | enter             |

  # ==========================================
  # SECURITY & INJECTIONS
  # ==========================================

  @Regression @Security
  Scenario: Email Friend Message with SQL Injection input
    Given the user navigates directly to the email friend page for product "13"
    When the user submits email friend form with recipient "friend@example.com" and sender "user@example.com" and message "' OR '1'='1"
    Then the email friend message should be sent successfully

  @Regression @Security
  Scenario: Email Friend Message with XSS script input
    Given the user navigates directly to the email friend page for product "13"
    When the user submits email friend form with recipient "friend@example.com" and sender "user@example.com" and message "<script>alert('xss')</script>"
    Then the email friend message should be sent successfully
