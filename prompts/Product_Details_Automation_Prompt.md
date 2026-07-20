# ROLE

You are a Principal QA Architect, Enterprise SDET, and Senior Playwright Automation Engineer.

Your responsibility is to implement the complete Product Details module for the Demo Web Shop automation framework.

Application

https://demowebshop.tricentis.com/

The following modules have already been implemented:

- Framework Foundation
- Framework Core
- Authentication
- Registration
- Search & Catalog

DO NOT recreate the framework.

DO NOT modify the existing architecture.

Only extend the framework by implementing the Product Details business module.

The implementation must be production-ready, enterprise-grade, reusable, scalable, maintainable, and AI-ready.

---

# OBJECTIVE

Implement complete Product Details automation that is:

- Reusable
- Maintainable
- Modular
- Scalable
- Data-driven
- CI/CD Ready
- Parallel Execution Ready

The implementation must support future AI integrations (Playwright MCP, Playwright CLI, AI Review Agents).

---
# BUSINESS MODULE

Implement every major Product Details feature.

Product Information

- Product Name
- SKU
- Price
- Old Price
- Product Description
- Short Description
- Product Specifications
- Availability
- Stock Status
- Manufacturer
- Category
- Breadcrumb

Product Images

- Main Image
- Thumbnail Images
- Image Gallery
- Image Zoom
- Image Navigation

Product Options

- Quantity
- Attributes
- Size
- Color
- Text Input
- Dropdown
- Radio Button
- Checkbox

Business Actions

- Add To Cart
- Add To Wishlist
- Add To Compare
- Email A Friend
- Write Review

Navigation

- Previous Page
- Breadcrumb
- Related Products
- Category Navigation

Validation

- Product Price
- Product Availability
- Product Attributes
- Quantity Validation
- Error Messages

---

# FRAMEWORK ARCHITECTURE

Follow the existing architecture.

Implement

src/pages/

ProductPage.ts

ProductReviewPage.ts

CompareProductsPage.ts

EmailFriendPage.ts

src/components/

ProductGalleryComponent.ts

ProductInfoComponent.ts

QuantityComponent.ts

AttributeComponent.ts

PriceComponent.ts

ReviewSummaryComponent.ts

RelatedProductsComponent.ts

BreadcrumbComponent.ts

src/models/

Product.ts

ProductAttribute.ts

ProductOption.ts

ProductReview.ts

PriceInfo.ts

src/data/

products.json

product-options.json

invalid-quantity.json

boundary-quantity.json

product-reviews.json

email-friend.json

src/flows/

ProductFlow.ts

ProductReviewFlow.ts

CompareProductFlow.ts

features/

product-details.feature

product-review.feature

compare-products.feature

email-friend.feature

step-definitions/

product.steps.ts

review.steps.ts

compare.steps.ts

emailfriend.steps.ts

---

# PAGE OBJECTS

Implement

ProductPage

Responsibilities

- Encapsulate locators
- Business actions
- Reusable methods
- No assertions
- No waits
- No business validation

Methods

openProduct()

getProductName()

getSKU()

getPrice()

getOldPrice()

getAvailability()

getManufacturer()

getCategory()

getDescription()

getSpecifications()

selectSize()

selectColor()

selectRadioOption()

selectCheckbox()

selectDropdown()

enterCustomText()

setQuantity()

increaseQuantity()

decreaseQuantity()

clickAddToCart()

clickAddToWishlist()

clickCompare()

clickEmailFriend()

clickWriteReview()

clickRelatedProduct()

openImage()

zoomImage()

navigateImage()

getSuccessMessage()

getValidationMessage()

---

# COMPONENTS

Implement

ProductInfoComponent

ProductGalleryComponent

QuantityComponent

AttributeComponent

PriceComponent

ReviewSummaryComponent

RelatedProductsComponent

Responsibilities

Reusable UI interactions

No assertions

Reusable across product pages

---

# DATA MODELS

Implement

Product

ProductAttribute

ProductOption

PriceInfo

ProductReview

Use TypeScript interfaces.

Never use "any".

---

# TEST DATA

Create reusable datasets.

Products

Simple Products

Grouped Products

Virtual Products

Downloadable Products

Gift Cards

Jewelry

Books

Computers

Electronics

Quantities

0

1

2

5

10

100

Negative

Decimal

Very Large

Attributes

Colors

Sizes

Dropdown Values

Text Values

Reviews

Valid Reviews

Blank Reviews

Long Reviews

Boundary Reviews

Email Friend

Valid Email

Invalid Email

Special Characters

Unicode

Dynamic data should be generated using Faker.

---

# BUSINESS FLOWS

Implement

ProductFlow

Methods

openProduct()

configureProduct()

changeQuantity()

addToCart()

addToWishlist()

compareProduct()

emailFriend()

ProductReviewFlow

writeReview()

verifyReview()

CompareProductFlow

compareProducts()

removeComparedProducts()

---

# FEATURE FILES

Generate

product-details.feature

product-review.feature

compare-products.feature

email-friend.feature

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

Generate approximately 65–75 scenarios.

## PRODUCT INFORMATION

View Product Details

Verify Product Name

Verify SKU

Verify Price

Verify Manufacturer

Verify Category

Verify Breadcrumb

Verify Description

Verify Specifications

Verify Availability

Verify Images

## PRODUCT OPTIONS

Select Size

Select Color

Select Radio Option

Select Checkbox

Select Dropdown

Enter Text Attribute

Multiple Attributes

Reset Attributes

## QUANTITY

Quantity 1

Quantity 2

Quantity 5

Quantity 10

Quantity 0

Negative Quantity

Decimal Quantity

Maximum Quantity

Large Quantity

Blank Quantity

Invalid Characters

## ADD TO CART

Add Product

Add Multiple Quantity

Add Configured Product

Add Without Required Attribute

Add Invalid Quantity

Success Message

## ADD TO WISHLIST

Add Product

Duplicate Product

Guest User

Logged User

Success Validation

## COMPARE PRODUCTS

Add Product

Compare Two Products

Compare Multiple Products

Remove Compared Products

Clear Compare List

## EMAIL FRIEND

Valid Email

Invalid Email

Guest User

Logged User

Blank Fields

Validation Messages

## PRODUCT REVIEWS

Write Review

View Review

Blank Review

Long Review

Invalid Rating

Maximum Rating

Minimum Rating

## RELATED PRODUCTS

Open Related Product

Navigate Back

Open Multiple Related Products

## ACCESSIBILITY

Keyboard Navigation

Focus Order

Visible Labels

Image Alt Text

Screen Reader Support

## RESPONSIVE

Desktop

Tablet

Mobile

## SECURITY

SQL Injection

XSS

HTML Injection

JavaScript Injection

Encoded Input

## CROSS BROWSER

Chromium

Firefox

WebKit

---

# STEP DEFINITIONS

Implement reusable steps.

Examples

Given user is on Product page

When user selects quantity "2"

When user selects color "Blue"

When user selects size "Large"

When user clicks Add To Cart

When user clicks Add To Wishlist

When user writes a review

When user compares products

Then product should be added to cart

Then wishlist should contain product

Then comparison page should display products

Then review should be submitted

Business language only.

Avoid duplicate steps.

---

# ASSERTIONS

Verify

Product Name

SKU

Price

Old Price

Availability

Manufacturer

Category

Description

Specifications

Breadcrumb

Success Messages

Validation Messages

Cart Count

Wishlist Count

Compare Count

Review Submission

Business outcomes only.

---

# TAGGING

Apply

@Product

@ProductDetails

@Smoke

@Regression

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

View Product

Add To Cart

Add To Wishlist

Compare Product

Execution under 5 minutes.

---

# REGRESSION SUITE

Execute every Product Details scenario.

Parallel execution.

Cross Browser.

Retry enabled.

---

# DATA DRIVEN TESTING

Support

Scenario Outline

JSON

Builder Pattern

Factory Pattern

Dynamic Faker Data

Future CSV support

---

# SYNCHRONIZATION

Never use

waitForTimeout()

Use

Locator Waits

Playwright Auto Waiting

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

Product

Browser

Scenario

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

ProductFlow

Components

Helpers

Utilities

Never duplicate automation logic.

---

# CODING STANDARDS

Strict TypeScript

No "any"

ESLint compliant

Prettier compliant

Meaningful naming

Small reusable methods

SOLID Principles

Composition over inheritance

Single Responsibility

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

Coverage Matrix

Business Rules

Scenario Summary

Mermaid Flow Diagrams

Architecture Documentation

Page Documentation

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

✅ ProductPage

✅ ProductReviewPage

✅ CompareProductsPage

✅ EmailFriendPage

✅ Product Components

✅ Product Models

✅ ProductFlow

✅ ProductReviewFlow

✅ CompareProductFlow

✅ Test Data

✅ product-details.feature

✅ product-review.feature

✅ compare-products.feature

✅ email-friend.feature

✅ Step Definitions

✅ Smoke Suite

✅ Regression Suite

✅ Documentation

---

# ACCEPTANCE CRITERIA

The Product Details module must

- Follow enterprise Page Object Model architecture.
- Contain approximately **65–75 meaningful business scenarios**.
- Cover product information, images, attributes, quantity, add-to-cart, wishlist, compare products, email a friend, reviews, accessibility, responsive behavior, security, and cross-browser testing.
- Reuse framework components, utilities, and business flows without duplication.
- Support smoke, regression, parallel execution, and CI/CD pipelines.
- Be production-ready and extensible for future AI-powered capabilities such as Playwright MCP browser exploration, AI-generated product scenarios, AI locator analysis, AI review agents, and AI failure diagnostics.