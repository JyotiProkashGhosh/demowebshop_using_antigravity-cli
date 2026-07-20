@Coupon @Cart
Feature: Demo Web Shop - Coupon Codes Suite
  As a customer of the Demo Web Shop
  I want to apply coupon promo codes in the shopping cart
  So that I can receive promotional discounts on order subtotals

  # ==========================================
  # NEGATIVE COUPON validations
  # ==========================================

  @Regression @Negative
  Scenario Outline: Coupon Code application error validations
    Given the user is on the Product page for "simpleBook"
    When the user enters quantity "1" on details page
    And the user clicks Add To Cart button
    And the user navigates directly to the Shopping Cart page
    And the user applies coupon code key "<coupon_key>" in cart
    Then a coupon validation message containing "<expected_message>" should appear on the cart page

    Examples:
      | coupon_key      | expected_message |
      | invalidCoupon   | was not found    |
      | emptyCoupon     | Enter coupon     |

  # ==========================================
  # SECURITY & INJECTIONS
  # ==========================================

  @Regression @Security
  Scenario: Apply Coupon with SQL Injection payload
    Given the user is on the Product page for "simpleBook"
    When the user enters quantity "1" on details page
    And the user clicks Add To Cart button
    And the user navigates directly to the Shopping Cart page
    And the user applies coupon code "' OR '1'='1" in cart
    Then a coupon validation message containing "was not found" should appear on the cart page
