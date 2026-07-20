@GiftCard @Cart
Feature: Demo Web Shop - Gift Cards Suite
  As a customer of the Demo Web Shop
  I want to apply gift card credits in the shopping cart
  So that I can redeem credit towards order totals

  # ==========================================
  # NEGATIVE GIFT CARD validations
  # ==========================================

  @Regression @Negative
  Scenario Outline: Gift Card code application error validations
    Given the user is on the Product page for "simpleBook"
    When the user enters quantity "1" on details page
    And the user clicks Add To Cart button
    And the user navigates directly to the Shopping Cart page
    And the user applies gift card code key "<gc_key>" in cart
    Then a gift card validation message containing "<expected_message>" should appear on the cart page

    Examples:
      | gc_key          | expected_message |
      | invalidGiftCard | was not found    |

  # ==========================================
  # SECURITY & INJECTIONS
  # ==========================================

  @Regression @Security
  Scenario: Apply Gift Card with SQL Injection payload
    Given the user is on the Product page for "simpleBook"
    When the user enters quantity "1" on details page
    And the user clicks Add To Cart button
    And the user navigates directly to the Shopping Cart page
    And the user applies gift card code "' OR '1'='1" in cart
    Then a gift card validation message containing "was not found" should appear on the cart page
