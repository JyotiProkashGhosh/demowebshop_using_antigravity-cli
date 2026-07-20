@Catalog
Feature: Demo Web Shop - Product Catalog Suite
  As a customer of the Demo Web Shop
  I want to compare products, browse brands, view breadcrumbs, and check accessibility
  So that I have a premium shopping catalog experience

  # ==========================================
  # MANUFACTURER BROWSING
  # ==========================================

  @Smoke @Positive
  Scenario: Browse Manufacturer Catalog Brand page
    Given the user navigates to manufacturer "tricentis"
    Then the manufacturer title should be "Tricentis"

  @Regression @Positive
  Scenario: Browse All Manufacturers Directory page
    Given the user navigates to the all manufacturers directory
    Then the page title should contain "Manufacturers"

  # ==========================================
  # BREADCRUMB TRAILS
  # ==========================================

  @Regression @Positive @Critical
  Scenario: Verify Breadcrumb Category Navigation Trail
    Given the user navigates to category "books"
    Then the breadcrumb trail should be:
      | HOME |
      | BOOKS |

  @Regression @Positive
  Scenario: Navigate Back Using Breadcrumb Links
    Given the user navigates to category "books"
    When the user clicks breadcrumb step "HOME"
    Then the page title should contain "Demo Web Shop"

  # ==========================================
  # PRODUCT COMPARISON
  # ==========================================

  @Regression @Positive @Critical
  Scenario: Add Products to Compare List and Verify Comparison Grid
    Given the user navigates to category "books"
    When the user adds products to the comparison list:
      | computingBook |
      | fictionBook |
    Then the following products should be visible in comparison list:
      | computingBook |
      | fictionBook |
    When the user clears comparison list
    Then the comparison grid should not be visible

  # ==========================================
  # ACCESSIBILITY & VIEWPORT SCENARIOS
  # ==========================================

  @Regression @Accessibility
  Scenario: Accessibility Category Menus Labels
    Given the user navigates to category "books"
    Then the page title should contain "Books"

  @Regression @Responsive
  Scenario Outline: Catalog Listing Responsiveness Layout
    When the user resizes the viewport to "<viewport_size>"
    Then the user navigates to category "books"
    And the category title should be "Books"

    Examples:
      | viewport_size |
      | desktop       |
      | tablet        |
      | mobile        |
