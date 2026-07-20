@Product @ProductDetails
Feature: Demo Web Shop - Product Details Suite
  As a customer of the Demo Web Shop
  I want to view details, configure options, adjust quantities, and add products to cart or wishlist
  So that I have a premium product detail view experience

  # ==========================================
  # PRODUCT INFORMATION
  # ==========================================

  @Smoke @Positive @Critical
  Scenario: View Product Details for Computing and Internet Book
    Given the user is on the Product page for "computingBook"
    Then the product name should be "Computing and Internet"
    And the product SKU should be "COMP_INT_1"
    And the product price should be 10.00
    And the product availability should be "In stock"
    And the product details description should contain "Get to know everything about computing and the internet."

  @Regression @Positive
  Scenario: Verify Product Specifications
    Given the user is on the Product page for "sneaker"
    Then the product specifications should contain:
      | Color | Blue |

  # ==========================================
  # DYNAMIC OPTIONS & ATTRIBUTES
  # ==========================================

  @Regression @Positive
  Scenario: Select Sizes and Colors on Configurable Products
    Given the user is on the Product page for "cheapComputer"
    When the user selects radio option "Slow" for attribute "product_attribute_72_5_18"
    And the user selects radio option "2 GB" for attribute "product_attribute_72_6_19"
    And the user selects radio option "320 GB" for attribute "product_attribute_72_3_20"
    Then the product name should be "Build your own cheap computer"

  # ==========================================
  # QUANTITY OPERATIONS & ADJUSTMENTS
  # ==========================================

  @Regression @Positive
  Scenario Outline: Adjust Quantity Using Up and Down Buttons
    Given the user is on the Product page for "computingBook"
    When the user enters quantity "1" on details page
    And the user clicks increase quantity button
    Then a success message containing "added" should not appear on the notification bar

  @Regression @Positive
  Scenario Outline: Configure Valid Quantity Values
    Given the user is on the Product page for "computingBook"
    When the user enters quantity "<qty>" on details page
    Then the product name should be "Computing and Internet"

    Examples:
      | qty |
      | 1   |
      | 2   |
      | 5   |
      | 10  |

  # ==========================================
  # QUANTITY VALIDATIONS
  # ==========================================

  @Regression @Negative @Critical
  Scenario Outline: Quantity Field Validations with Invalid Inputs
    Given the user is on the Product page for "computingBook"
    When the user enters quantity "<invalid_qty>" on details page
    And the user clicks Add To Cart button
    Then a validation error containing "Quantity should be positive" should appear on the details page

    Examples:
      | invalid_qty |
      | zeroQty     |
      | negativeQty |
      | textQty     |
      | blankQty    |

  @Regression @Boundary
  Scenario Outline: Quantity Field Validations with Boundary Values
    Given the user is on the Product page for "computingBook"
    When the user enters quantity "<boundary_qty>" on details page
    And the user clicks Add To Cart button
    Then a success message containing "The product has been added" should appear on the notification bar

    Examples:
      | boundary_qty |
      | maxQty       |

  # ==========================================
  # ADD TO CART
  # ==========================================

  @Smoke @Positive @Critical
  Scenario: Add Product to Shopping Cart
    Given the user is on the Product page for "computingBook"
    When the user enters quantity "1" on details page
    And the user clicks Add To Cart button
    Then a success message containing "The product has been added to your shopping cart" should appear on the notification bar

  @Regression @Positive
  Scenario: Add Configured Product to Shopping Cart
    Given the user is on the Product page for "cheapComputer"
    When the user configures product with option key "cheapComputerConfigured"
    And the user clicks Add To Cart button
    Then a success message containing "The product has been added to your shopping cart" should appear on the notification bar

  @Regression @Negative
  Scenario: Add Configurable Product Without Selecting Required Attributes
    Given the user is on the Product page for "buildYourOwnComputer"
    When the user clicks Add To Cart button
    Then a validation error containing "Please select" should appear on the details page

  # ==========================================
  # ADD TO WISHLIST
  # ==========================================

  @Smoke @Positive @Critical
  Scenario: Add Product to Wishlist
    Given the user is on the Product page for "sneaker"
    When the user enters quantity "1" on details page
    And the user clicks Add To Wishlist button
    Then a success message containing "The product has been added to your wishlist" should appear on the notification bar

  # ==========================================
  # RELATED PRODUCTS
  # ==========================================

  @Regression @Positive
  Scenario: Related Products Link Redirection
    Given the user is on the Product page for "computingBook"
    When the user clicks related product "Fiction"
    Then the product name should be "Fiction"

  # ==========================================
  # GALLERY & LIGHTBOX
  # ==========================================

  @Regression @Positive
  Scenario: Gallery Image Lightbox and Thumbnails Navigation
    Given the user is on the Product page for "cheapComputer"
    When the user clicks the main product image
    Then the product name should be "Build your own cheap computer"

  # ==========================================
  # RESPONSIVE & VIEWPORTS
  # ==========================================

  @Regression @Responsive
  Scenario Outline: Product Page Layout Responsiveness
    When the user resizes the viewport to "<viewport_size>"
    And the user is on the Product page for "computingBook"
    Then the product name should be "Computing and Internet"

    Examples:
      | viewport_size |
      | desktop       |
      | tablet        |
      | mobile        |
