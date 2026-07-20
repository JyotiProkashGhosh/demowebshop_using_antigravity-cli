@Product @ProductReview
Feature: Demo Web Shop - Write Product Reviews
  As a customer of the Demo Web Shop
  I want to write reviews and rate products
  So that I can share my opinions with other shoppers

  Background:
    Given the user is on the Registration page
    When the user registers with valid user key "validMaleUser"
    And the user is on the Product page for "computingBook"

  # ==========================================
  # POSITIVE REVIEWS
  # ==========================================

  @Smoke @Positive @Critical
  Scenario: Submit Valid Review for Book
    When the user writes a review with key "validReview"
    Then the review should be submitted successfully

  @Regression @Positive
  Scenario Outline: Submit Review with Different Rating values
    Given the user navigates directly to the review page for product "13"
    When the user submits a review with title "Good product" and text "Liked it, works completely well." and rating <stars>
    Then the review should be submitted successfully

    Examples:
      | stars |
      | 1     |
      | 2     |
      | 3     |
      | 4     |
      | 5     |

  # ==========================================
  # NEGATIVE REVIEWS
  # ==========================================

  @Regression @Negative @Critical
  Scenario Outline: Submit Review with Missing Fields
    When the user writes a review with key "<blank_key>"
    Then a review validation error containing "<expected_message>" should appear on the reviews page

    Examples:
      | blank_key        | expected_message         |
      | blankReviewTitle | Review title is required |
      | blankReviewText  | Review text is required  |

  # ==========================================
  # SECURITY & INJECTIONS
  # ==========================================

  @Regression @Security
  Scenario: Submit Review with SQL Injection Payload
    Given the user navigates directly to the review page for product "13"
    When the user submits a review with title "' OR '1'='1" and text "Checking SQLi safety on review fields." and rating 5
    Then the review should be submitted successfully

  @Regression @Security
  Scenario: Submit Review with XSS Script Injection Payload
    Given the user navigates directly to the review page for product "13"
    When the user submits a review with title "<script>alert('xss')</script>" and text "Checking XSS block safety on reviews." and rating 5
    Then the review should be submitted successfully
