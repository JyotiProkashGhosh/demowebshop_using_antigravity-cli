@Wishlist
Feature: Demo Web Shop - Wishlist Suite
  As a customer of the Demo Web Shop
  I want to add items to my wishlist, update quantities, share the wishlist, and move items to the cart
  So that I have a premium wishlist management experience

  # ==========================================
  # POSITIVE WISHLIST INTERACTIONS
  # ==========================================

  @Smoke @Positive @Critical
  Scenario: Add Product to Wishlist
    Given the user is on the Product page for "wishlistSneaker"
    When the user enters quantity "2" on details page
    And the user clicks Add To Wishlist button
    Then a success message containing "The product has been added to your wishlist" should appear on the notification bar
    And the wishlist count should be updated to 2

  @Regression @Positive
  Scenario: Remove Product from Wishlist
    Given the user is on the Product page for "wishlistSneaker"
    When the user enters quantity "1" on details page
    And the user clicks Add To Wishlist button
    And the user navigates directly to the Wishlist page
    And the user removes product "wishlistSneaker" from wishlist
    Then the wishlist should be empty
    And the wishlist count should be updated to 0

  @Regression @Positive @Critical
  Scenario: Move Product from Wishlist to Cart
    Given the user is on the Product page for "wishlistSneaker"
    When the user enters quantity "3" on details page
    And the user clicks Add To Wishlist button
    And the user navigates directly to the Wishlist page
    And the user moves product "wishlistSneaker" from wishlist to cart
    Then the shopping cart page should list products:
      | wishlistSneaker |
    And the cart count should be updated to 3
    And the wishlist count should be updated to 0

  @Regression @Positive
  Scenario: Update Wishlist Item Quantity
    Given the user is on the Product page for "wishlistSneaker"
    When the user enters quantity "1" on details page
    And the user clicks Add To Wishlist button
    And the user navigates directly to the Wishlist page
    And the user updates product "wishlistSneaker" quantity to "5" in wishlist
    Then the wishlist count should be updated to 5

  @Regression @Positive
  Scenario: Share Wishlist using Share Link
    Given the user is on the Product page for "wishlistSneaker"
    When the user enters quantity "1" on details page
    And the user clicks Add To Wishlist button
    And the user navigates directly to the Wishlist page
    Then the user should be able to retrieve a valid wishlist share link
    And navigating to the share link should display the user's shared wishlist page
