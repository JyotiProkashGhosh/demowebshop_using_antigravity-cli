@Cart @ShoppingCart
Feature: Demo Web Shop - Shopping Cart Suite
  As a customer of the Demo Web Shop
  I want to manage my shopping cart items, update quantities, view mini-cart updates, and proceed to checkout
  So that I have a premium shopping cart experience

  # ==========================================
  # POSITIVE SHOPPING CART INTERACTIONS
  # ==========================================

  @Smoke @Positive @Critical
  Scenario: Add Single Product to Shopping Cart
    Given the user is on the Product page for "simpleBook"
    When the user enters quantity "2" on details page
    And the user clicks Add To Cart button
    Then a success message containing "The product has been added to your shopping cart" should appear on the notification bar
    And the cart count should be updated to 2

  @Regression @Positive
  Scenario: Add Multiple Products to Shopping Cart
    Given the user is on the Product page for "simpleBook"
    When the user enters quantity "1" on details page
    And the user clicks Add To Cart button
    And the user is on the Product page for "sneakerProduct"
    When the user enters quantity "3" on details page
    And the user clicks Add To Cart button
    Then the cart count should be updated to 4
    And the shopping cart page should list products:
      | simpleBook     |
      | sneakerProduct |

  @Regression @Positive @Critical
  Scenario: Update Cart Quantity and Subtotals
    Given the user is on the Product page for "simpleBook"
    When the user enters quantity "2" on details page
    And the user clicks Add To Cart button
    And the user navigates directly to the Shopping Cart page
    And the user updates product "simpleBook" quantity to "5" in cart
    Then the cart count should be updated to 5
    And the shopping cart subtotal should be updated to 50.00

  @Regression @Positive
  Scenario: Increase and Decrease Cart Quantities
    Given the user is on the Product page for "simpleBook"
    When the user enters quantity "3" on details page
    And the user clicks Add To Cart button
    And the user navigates directly to the Shopping Cart page
    And the user increases product "simpleBook" quantity by 2 in cart
    Then the cart count should be updated to 5
    When the user decreases product "simpleBook" quantity by 3 in cart
    Then the cart count should be updated to 2

  @Smoke @Positive
  Scenario: Remove Product from Shopping Cart
    Given the user is on the Product page for "simpleBook"
    When the user enters quantity "1" on details page
    And the user clicks Add To Cart button
    And the user navigates directly to the Shopping Cart page
    And the user removes product "simpleBook" from shopping cart
    Then the shopping cart should be empty
    And the cart count should be updated to 0

  @Regression @Positive
  Scenario: Clear Entire Shopping Cart
    Given the user is on the Product page for "simpleBook"
    When the user enters quantity "1" on details page
    And the user clicks Add To Cart button
    And the user is on the Product page for "sneakerProduct"
    When the user enters quantity "2" on details page
    And the user clicks Add To Cart button
    And the user navigates directly to the Shopping Cart page
    And the user clears the shopping cart
    Then the shopping cart should be empty
    And the cart count should be updated to 0

  @Regression @Positive
  Scenario: Continue Shopping from Cart Page
    Given the user is on the Product page for "simpleBook"
    When the user enters quantity "1" on details page
    And the user clicks Add To Cart button
    And the user navigates directly to the Shopping Cart page
    And the user clicks Continue Shopping button
    Then the user should be redirected back to the previous shopping section or home page

  @Smoke @Positive @Critical
  Scenario: Proceed to Checkout with Terms Acceptance
    Given the user is on the Registration page
    When the user registers with valid user key "validMaleUser"
    And the user is on the Product page for "simpleBook"
    When the user enters quantity "1" on details page
    And the user clicks Add To Cart button
    And the user navigates directly to the Shopping Cart page
    And the user accepts terms of service
    And the user clicks Proceed to Checkout
    Then the user should be redirected to the checkout billing address page

  # ==========================================
  # NEGATIVE & BOUNDARY VALIDATIONS
  # ==========================================

  @Regression @Negative
  Scenario Outline: Quantity Field validations on Shopping Cart
    Given the user is on the Product page for "simpleBook"
    When the user enters quantity "2" on details page
    And the user clicks Add To Cart button
    And the user navigates directly to the Shopping Cart page
    And the user updates product "simpleBook" quantity to "<qty>" in cart
    Then a cart validation error containing "<expected_message>" should appear on the cart page

    Examples:
      | qty         | expected_message    |
      | -5          | positive            |
      | 1.5         | number              |

  # ==========================================
  # FLYOUT MINI CART INTERACTIONS
  # ==========================================

  @Regression @Positive
  Scenario: Flyout Mini Cart Update on Product Addition
    Given the user is on the Product page for "simpleBook"
    When the user enters quantity "2" on details page
    And the user clicks Add To Cart button
    And the user hovers over top Shopping Cart flyout link
    Then the mini cart should contain product "simpleBook" with quantity 2
    And the mini cart subtotal should be updated to 20.00

  # ==========================================
  # PERSISTENCE & NAVIGATION
  # ==========================================

  @Regression @Positive
  Scenario: Shopping Cart State Persistence across Refresh
    Given the user is on the Product page for "simpleBook"
    When the user enters quantity "2" on details page
    And the user clicks Add To Cart button
    And the user reloads the current page
    Then the cart count should be updated to 2
    And the user navigates directly to the Shopping Cart page
    And the shopping cart page should list products:
      | simpleBook |
