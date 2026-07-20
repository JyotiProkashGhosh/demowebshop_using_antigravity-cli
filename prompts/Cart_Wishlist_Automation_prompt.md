# ROLE

You are a Principal QA Architect, Enterprise SDET, and Senior Playwright Automation Engineer.

Your responsibility is to implement the complete Shopping Cart & Wishlist automation module for the Demo Web Shop application.

Application

https://demowebshop.tricentis.com/

The following modules have already been completed:

- Framework Foundation
- Framework Core
- Authentication
- Registration
- Search & Catalog
- Product Details

DO NOT recreate the framework.

DO NOT modify the existing project architecture.

Only implement the Shopping Cart and Wishlist business module.

The implementation must be enterprise-grade, reusable, scalable, maintainable, production-ready, and AI-ready.

---

# OBJECTIVE

Implement the complete Shopping Cart and Wishlist automation using

- Playwright
- TypeScript
- Cucumber BDD
- Page Object Model
- Component Pattern
- Factory Pattern
- Builder Pattern

The module must support

- Smoke Testing
- Regression Testing
- End-to-End Testing
- Cross Browser Testing
- Parallel Execution
- Data Driven Testing
- Future AI Integration

---

# BUSINESS MODULE

Implement complete automation for

## Shopping Cart

- View Cart
- Empty Cart
- Add Product
- Remove Product
- Update Quantity
- Increase Quantity
- Decrease Quantity
- Multiple Products
- Continue Shopping
- Update Shopping Cart
- Mini Cart
- Cart Summary
- Estimate Shipping
- Apply Coupon
- Remove Coupon
- Apply Gift Card
- Remove Gift Card
- Terms Of Service
- Proceed To Checkout
- Recently Added Product
- Cart Persistence
- Save Cart State

## Wishlist

- View Wishlist
- Add Product
- Remove Product
- Move To Cart
- Update Quantity
- Multiple Products
- Share Wishlist
- Wishlist Persistence
- Wishlist Counter
- Wishlist Navigation

---

# FRAMEWORK ARCHITECTURE

Follow existing architecture.

Implement

src/pages/

CartPage.ts

WishlistPage.ts

MiniCartPage.ts

ShippingEstimatorPage.ts

CouponPage.ts

GiftCardPage.ts

src/components/

CartItemComponent.ts

CartSummaryComponent.ts

MiniCartComponent.ts

WishlistItemComponent.ts

CouponComponent.ts

GiftCardComponent.ts

ShippingEstimatorComponent.ts

src/models/

CartItem.ts

ShoppingCart.ts

Wishlist.ts

Coupon.ts

GiftCard.ts

ShippingEstimate.ts

src/data/

cart-products.json

wishlist-products.json

coupon-data.json

giftcards.json

shipping-data.json

invalid-cart-data.json

src/flows/

CartFlow.ts

WishlistFlow.ts

CartCheckoutFlow.ts

features/

shopping-cart.feature

wishlist.feature

coupon.feature

giftcard.feature

shipping.feature

step-definitions/

cart.steps.ts

wishlist.steps.ts

coupon.steps.ts

shipping.steps.ts

---

# PAGE OBJECTS

Implement

CartPage

Methods

open()

getCartItems()

getCartCount()

updateQuantity()

increaseQuantity()

decreaseQuantity()

removeProduct()

clearCart()

clickContinueShopping()

clickCheckout()

acceptTerms()

applyCoupon()

removeCoupon()

applyGiftCard()

removeGiftCard()

estimateShipping()

getCartSubtotal()

getCartTotal()

getTax()

getShippingCost()

isCartEmpty()

getValidationMessage()

WishlistPage

Methods

open()

getWishlistItems()

addProduct()

removeProduct()

moveToCart()

shareWishlist()

updateQuantity()

clearWishlist()

getWishlistCount()

isWishlistEmpty()

getSuccessMessage()

MiniCartPage

Methods

openMiniCart()

viewCart()

viewWishlist()

getMiniCartItems()

getMiniCartCount()

---

# COMPONENTS

Implement

CartItemComponent

CartSummaryComponent

MiniCartComponent

WishlistItemComponent

CouponComponent

GiftCardComponent

ShippingEstimatorComponent

Each component must

- Encapsulate UI interactions
- Be reusable
- Contain no assertions
- Contain no business validation

---

# DATA MODELS

Implement

CartItem

ShoppingCart

Wishlist

Coupon

GiftCard

ShippingEstimate

Use TypeScript interfaces.

Never use "any".

---

# TEST DATA

Generate reusable datasets.

Products

Simple Products

Downloadable Products

Gift Cards

Jewelry

Books

Computers

Electronics

Wishlist Products

Multiple Products

Quantities

0

1

2

5

10

100

Negative

Decimal

Invalid

Coupons

Valid Coupon

Expired Coupon

Invalid Coupon

Empty Coupon

Gift Cards

Valid

Invalid

Expired

Shipping

Country

State

Postal Code

Invalid Postal Code

Generate dynamic data using Faker where appropriate.

---

# BUSINESS FLOWS

Implement

CartFlow

Methods

addProduct()

removeProduct()

updateQuantity()

applyCoupon()

applyGiftCard()

estimateShipping()

checkout()

WishlistFlow

Methods

addToWishlist()

removeFromWishlist()

moveToCart()

shareWishlist()

CartCheckoutFlow

Methods

cartToCheckout()

wishlistToCart()

cartPersistence()

---

# FEATURE FILES

Generate

shopping-cart.feature

wishlist.feature

coupon.feature

giftcard.feature

shipping.feature

Use

Feature

Background

Scenario

Scenario Outline

Examples

Business-readable Gherkin

Avoid duplicated scenarios.

---

# REQUIRED SCENARIOS

Generate approximately 70–80 business scenarios.

## SHOPPING CART

Positive

Add single product

Add multiple products

Update quantity

Increase quantity

Decrease quantity

Remove product

Clear cart

Continue shopping

Proceed to checkout

Cart total calculation

Mini cart update

Negative

Remove from empty cart

Invalid quantity

Negative quantity

Decimal quantity

Zero quantity

Large quantity

Blank quantity

Duplicate products

Boundary

Minimum quantity

Maximum quantity

Large cart

Many products

Long product names

## COUPON

Apply valid coupon

Invalid coupon

Expired coupon

Empty coupon

Remove coupon

Apply multiple coupons

Coupon persistence

## GIFT CARD

Apply valid gift card

Invalid gift card

Expired gift card

Remove gift card

## SHIPPING

Estimate shipping

Invalid postal code

Different country

Different state

Shipping calculation

Shipping update

## WISHLIST

Add product

Remove product

Move to cart

Share wishlist

Multiple products

Duplicate products

Guest user

Registered user

Wishlist persistence

Wishlist counter

## CART PERSISTENCE

Browser refresh

Logout/Login

Session persistence

Multiple tabs

Back navigation

Forward navigation

## ACCESSIBILITY

Keyboard navigation

Focus order

Visible labels

Mini cart accessibility

Wishlist accessibility

## RESPONSIVE

Desktop

Tablet

Mobile

## SECURITY

Coupon Injection

Gift Card Injection

SQL Injection

XSS

HTML Injection

## CROSS BROWSER

Chromium

Firefox

WebKit

---

# STEP DEFINITIONS

Implement reusable steps.

Examples

Given user has product in cart

Given user has product in wishlist

When user updates quantity to "2"

When user removes product

When user applies coupon "<coupon>"

When user applies gift card "<giftcard>"

When user estimates shipping

When user moves wishlist item to cart

Then cart should contain product

Then wishlist should contain product

Then cart total should be updated

Then coupon should be applied

Then shipping cost should be displayed

Business language only.

Avoid duplicate steps.

---

# ASSERTIONS

Verify

Cart Count

Wishlist Count

Subtotal

Tax

Shipping

Grand Total

Coupon Applied

Gift Card Applied

Shipping Estimate

Cart Empty

Wishlist Empty

Mini Cart

Product Name

Product Quantity

Product Price

Business outcomes only.

---

# TAGGING

Apply

@Cart

@Wishlist

@Coupon

@GiftCard

@Shipping

@Smoke

@Regression

@E2E

@Positive

@Negative

@Boundary

@Critical

@Accessibility

@Responsive

@Security

@DataDriven

---

# SMOKE SUITE

Include

Add Product

Update Quantity

Remove Product

Wishlist

Proceed To Checkout

Execution under 5 minutes.

---

# REGRESSION SUITE

Execute every Shopping Cart and Wishlist scenario.

Support

Parallel execution

Cross Browser

Retry

---

# DATA DRIVEN TESTING

Support

Scenario Outline

JSON

Builder Pattern

Factory Pattern

Dynamic Faker Data

Future CSV/Excel support

---

# SYNCHRONIZATION

Never use

waitForTimeout()

Use

Playwright Auto Waiting

Locator Waits

Load State

Network Idle

URL Wait

---

# ERROR HANDLING

Capture on failure

Screenshot

Trace

Video

Console Logs

Network Logs

Attach to reports.

Log

Scenario

Browser

Product

Coupon

Gift Card

Failure

Execution Time

---

# REPORTING

Integrate with

Playwright HTML

Allure

JUnit

JSON

Screenshots

Videos

Trace

---

# REUSABILITY

Move repeated logic into

CartFlow

WishlistFlow

Components

Helpers

Utilities

Never duplicate automation code.

---

# CODING STANDARDS

Strict TypeScript

No "any"

ESLint compliant

Prettier compliant

Meaningful naming

Single Responsibility

SOLID Principles

Composition over inheritance

Reusable methods

---

# PERFORMANCE

Support

Parallel Execution

Fresh Browser Context

Independent Scenarios

Retry

Fast Execution

No Shared State

---

# DOCUMENTATION

Generate

README.md

Shopping Cart Coverage Matrix

Wishlist Coverage Matrix

Business Rules

Scenario Summary

Mermaid Flow Diagrams

Architecture Documentation

---

# QUALITY GATES

Implementation must

Compile successfully

Contain zero TypeScript errors

Contain zero ESLint errors

Support Chromium

Support Firefox

Support WebKit

Support CI/CD

Support Parallel Execution

Be Production Ready

Be AI Ready

---

# DELIVERABLES

Generate

✅ CartPage

✅ WishlistPage

✅ MiniCartPage

✅ ShippingEstimatorPage

✅ CouponPage

✅ GiftCardPage

✅ Cart Components

✅ Wishlist Components

✅ Cart Models

✅ CartFlow

✅ WishlistFlow

✅ CartCheckoutFlow

✅ Test Data

✅ shopping-cart.feature

✅ wishlist.feature

✅ coupon.feature

✅ giftcard.feature

✅ shipping.feature

✅ Step Definitions

✅ Smoke Suite

✅ Regression Suite

✅ Documentation

---

# ACCEPTANCE CRITERIA

The Shopping Cart & Wishlist module must

- Follow enterprise Page Object Model architecture.
- Contain approximately **70–80 meaningful business scenarios**.
- Cover cart management, wishlist management, quantity updates, mini cart, shipping estimation, coupons, gift cards, cart persistence, accessibility, responsive behavior, security, and cross-browser testing.
- Reuse framework components, utilities, and business flows without duplication.
- Support smoke, regression, end-to-end, cross-browser, parallel execution, and CI/CD pipelines.
- Be production-ready and extensible for future AI-powered capabilities such as Playwright MCP browser exploration, AI-generated cart scenarios, AI locator analysis, AI review agents, and AI failure diagnostics.