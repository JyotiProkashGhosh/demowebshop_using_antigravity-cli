@Shipping @Cart
Feature: Demo Web Shop - Shipping Estimator Suite
  As a customer of the Demo Web Shop
  I want to estimate shipping costs in the shopping cart
  So that I know delivery costs before proceeding to checkout

  # ==========================================
  # POSITIVE SHIPPING ESTIMATES
  # ==========================================

  @Smoke @Positive @Critical
  Scenario: Estimate Shipping for Valid Address
    Given the user is on the Product page for "simpleBook"
    When the user enters quantity "1" on details page
    And the user clicks Add To Cart button
    And the user navigates directly to the Shopping Cart page
    And the user estimates shipping for key "validUS"
    Then the shipping estimator results should contain "ground"
    And the cart shipping cost should be calculated in summary

  @Regression @Positive
  Scenario: Estimate Shipping for International Address
    Given the user is on the Product page for "simpleBook"
    When the user enters quantity "1" on details page
    And the user clicks Add To Cart button
    And the user navigates directly to the Shopping Cart page
    And the user estimates shipping for key "international"
    Then the shipping estimator results should contain "ground"

  # ==========================================
  # NEGATIVE SHIPPING Estimations
  # ==========================================

  @Regression @Negative
  Scenario: Estimate Shipping with Invalid Postal Code
    Given the user is on the Product page for "simpleBook"
    When the user enters quantity "1" on details page
    And the user clicks Add To Cart button
    And the user navigates directly to the Shopping Cart page
    And the user estimates shipping for key "invalidZip"
    Then the shipping estimator results should contain "error"
