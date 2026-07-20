@Categories
Feature: Demo Web Shop - Category Catalog Navigation
  As a customer of the Demo Web Shop
  I want to browse categories, apply sorting, filtering, and pagination
  So that I can locate and filter items in the catalog

  # ==========================================
  # POSITIVE BROWSING SCENARIOS
  # ==========================================

  @Smoke @Positive @Critical
  Scenario Outline: Browse Main Category Pages
    Given the user navigates to category "<category_key>"
    Then the category title should be "<expected_title>"
    And the visible products count should be at least 1

    Examples:
      | category_key     | expected_title   |
      | books            | Books            |
      | notebooks        | Notebooks        |
      | cellphones       | Cell phones      |
      | apparel          | Apparel & Shoes  |
      | digitaldownloads | Digital downloads|
      | jewelry          | Jewelry          |
      | giftcards        | Gift Cards       |

  # ==========================================
  # PRODUCT SORTING SCENARIOS
  # ==========================================

  @Regression @Positive
  Scenario Outline: Sort Products in Category Listing
    Given the user navigates to category "books"
    When the user sorts products by option "<sort_option>"
    Then the products should be sorted <expected_order>

    Examples:
      | sort_option | expected_order         |
      | Name: A to Z| alphabetically A-Z     |
      | Price: Low to High | by price low to high |
      | Price: High to Low | by price high to low |

  # ==========================================
  # PRODUCT FILTERING SCENARIOS
  # ==========================================

  @Regression @Positive
  Scenario Outline: Filter Category Products by Price Ranges
    Given the user navigates to category "books"
    When the user filters products by price range "<price_filter>"
    Then the visible products count should be at least 1

    Examples:
      | price_filter    |
      | Under 25.00     |

  @Regression @Positive
  Scenario: Filter Category and Clear Filter Options
    Given the user navigates to category "books"
    When the user filters products by price range "Under 25.00"
    And the user clears active filters
    Then the visible products count should be at least 1

  # ==========================================
  # PRODUCT PAGINATION SCENARIOS
  # ==========================================

  @Regression @Positive
  Scenario: Pagination Navigation and Page Selection
    Given the user navigates to category "books"
    When the user sorts products by option "Name: A to Z"
    And the user selects page size 4
    And the user navigates listing to page "2"
    Then the active page number in pagination should be 2
    When the user clicks previous page link
    Then the active page number in pagination should be 1
