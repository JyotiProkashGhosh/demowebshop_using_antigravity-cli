@Product @Compare
Feature: Demo Web Shop - Compare Products
  As a customer of the Demo Web Shop
  I want to add products to the compare list, view comparison columns, and clear comparisons
  So that I can compare features of products

  # ==========================================
  # COMPARISON MANAGEMENT
  # ==========================================

  @Smoke @Positive @Critical
  Scenario: Compare Multiple Products from Details Pages
    When the user compares products with keys:
      | computingBook |
      | fictionBook |
    Then the comparison list should contain products:
      | computingBook |
      | fictionBook |

  @Regression @Positive
  Scenario: Remove Single Product from Comparison Columns
    When the user compares products with keys:
      | computingBook |
      | fictionBook |
    And the user removes product "computingBook" from comparison list
    Then the comparison list should contain products:
      | fictionBook |

  @Regression @Positive
  Scenario: Clear All Compared Products
    When the user compares products with keys:
      | computingBook |
      | fictionBook |
    And the user clears comparison list on compare page
    Then the comparison grid table should not be visible
