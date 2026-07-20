@Search
Feature: Demo Web Shop - Search Suite
  As a customer of the Demo Web Shop
  I want to search for products using keywords and advanced options
  So that I can quickly find items I want to buy

  Background:
    Given the user is on the Search page

  # ==========================================
  # POSITIVE SEARCH SCENARIOS
  # ==========================================

  @Smoke @Positive @Critical
  Scenario: Search with Valid Exact Keyword from Header
    Given the user is on the Home page
    When the user searches for keyword "books" from header
    Then search results matching the keyword should be displayed
    And the search URL should contain "/search"

  @Smoke @Positive @Critical
  Scenario: Search with Valid Exact Keyword on Search Page
    When the user searches for keyword "computers" on the Search page
    Then search results matching the keyword should be displayed

  @Regression @Positive
  Scenario Outline: Search with Partial and Variations of Keywords
    When the user searches for keyword "<partial_keyword>" on the Search page
    Then search results matching the keyword should be displayed

    Examples:
      | partial_keyword |
      | books           |
      | partialBook     |
      | partialComp     |
      | giftcard        |

  @Regression @Positive
  Scenario: Search via Keyboard Enter Key
    Given the user is on the Home page
    When the user searches for keyword "books" from header
    Then the page title should contain "Search"

  @Regression @Positive
  Scenario: Search Reset and Input Clearing
    When the user searches for keyword "computers" on the Search page
    And the user resets search inputs
    Then the search input field on the search page should be empty

  # ==========================================
  # NEGATIVE SEARCH SCENARIOS
  # ==========================================

  @Regression @Negative @Critical
  Scenario Outline: Search with Invalid Queries
    When the user searches for keyword "<invalid_key>" on the Search page
    Then a no results message should be displayed
    And the search results count should be 0

    Examples:
      | invalid_key |
      | nonExistent |
      | numbersOnly |
      | symbolsOnly |

  # ==========================================
  # BOUNDARY SEARCH SCENARIOS
  # ==========================================

  @Regression @Boundary
  Scenario Outline: Search Validation with Boundary Inputs
    When the user searches for keyword "<boundary_key>" on the Search page
    Then a no results message should be displayed

    Examples:
      | boundary_key    |
      | veryLongKeyword |
      | oneCharacter    |

  @Regression @Boundary
  Scenario Outline: Search with Leading and Trailing Spaces
    When the user searches for keyword "<spaces_key>" on the Search page
    Then search results matching the keyword should be displayed

    Examples:
      | spaces_key     |
      | leadingSpaces  |
      | trailingSpaces |

  # ==========================================
  # SECURITY INJECTION SCENARIOS
  # ==========================================

  @Regression @Security
  Scenario Outline: Search Field Robustness against Code Injections
    When the user searches for keyword "<injection_key>" on the Search page
    Then the search results count should be 0

    Examples:
      | injection_key |
      | sqlInjection  |
      | xssPayload    |

  # ==========================================
  # ADVANCED SEARCH BUSINESS RULES
  # ==========================================

  @Regression @Positive @Critical
  Scenario: Advanced Search Filtered by Category
    When the user enables advanced search options
    And the user selects advanced search category "Books"
    And the user searches for keyword "Fiction" on the Search page
    Then search results matching the keyword should be displayed

  @Regression @Positive
  Scenario: Advanced Search Filtered by Category and Subcategories
    When the user enables advanced search options
    And the user selects advanced search category "Books"
    And the user checks the search subcategories checkbox
    And the user searches for keyword "Fiction" on the Search page
    Then search results matching the keyword should be displayed

  @Regression @Positive
  Scenario: Advanced Search Filtered by Manufacturer
    When the user enables advanced search options
    And the user selects advanced search manufacturer "Tricentis"
    And the user searches for keyword "Tricentis" on the Search page
    Then a no results message should be displayed
