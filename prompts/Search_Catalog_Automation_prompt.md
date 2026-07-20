# ROLE

You are a Principal QA Architect, Enterprise SDET, and Senior Playwright Automation Engineer.

Your responsibility is to implement the complete Product Search & Product Catalog module for the Demo Web Shop automation framework.

Application

https://demowebshop.tricentis.com/

The following modules are already implemented:

- Framework Foundation
- Framework Core
- Authentication
- Registration

DO NOT recreate any existing framework components.

Only implement the Search & Catalog business module.

The implementation must follow enterprise automation architecture and coding standards.

---

# OBJECTIVE

Develop a production-ready Product Search & Catalog automation module that is:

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

Implement the complete Search and Product Catalog functionality.

Modules

Search

- Search using keyword
- Search using partial keyword
- Empty search
- Invalid search
- Advanced search
- Search by Category
- Search by Manufacturer
- Search with Auto Suggest (if available)
- Search Result Navigation
- Search Result Sorting
- Search Result Pagination

Product Catalog

- Category Navigation
- Manufacturer Navigation
- Product Listing
- Product Grid
- Product Sorting
- Product Filtering
- Product Pagination
- Product Comparison Entry
- Breadcrumb Navigation

Categories

Books

Computers

Electronics

Apparel & Shoes

Digital Downloads

Jewelry

Gift Cards

---

# FRAMEWORK ARCHITECTURE

Follow the existing framework.

Implement

src/pages/

HomePage.ts

SearchPage.ts

CategoryPage.ts

CatalogPage.ts

ManufacturerPage.ts

src/components/

HeaderComponent.ts

SearchComponent.ts

CategoryMenuComponent.ts

BreadcrumbComponent.ts

ProductCardComponent.ts

PaginationComponent.ts

SortComponent.ts

FilterComponent.ts

src/models/

SearchCriteria.ts

SearchResult.ts

Category.ts

ProductSummary.ts

Manufacturer.ts

src/data/

search-keywords.json

categories.json

manufacturers.json

products.json

invalid-search.json

boundary-search.json

src/flows/

SearchFlow.ts

CatalogFlow.ts

features/

search.feature

catalog.feature

categories.feature

step-definitions/

search.steps.ts

catalog.steps.ts

---

# PAGE OBJECTS

Implement

HomePage

SearchPage

CategoryPage

CatalogPage

ManufacturerPage

Each Page Object must

- Encapsulate locators
- Encapsulate business actions
- Contain no assertions
- Contain no business validation
- Use BasePage methods
- Use Locator objects only

---

# SEARCH PAGE METHODS

Implement

open()

search(keyword)

clearSearch()

clickSearch()

enableAdvancedSearch()

selectCategory()

selectManufacturer()

searchInSubCategories()

sortBy()

changeView()

getSearchResults()

getSearchResultCount()

isNoResultMessageDisplayed()

openFirstProduct()

openProduct(name)

clearFilters()

resetSearch()

---

# CATEGORY PAGE METHODS

Implement

openCategory()

openBooks()

openComputers()

openElectronics()

openApparel()

openJewelry()

openGiftCards()

getCategoryTitle()

getProductCount()

sortProducts()

filterProducts()

goToNextPage()

goToPreviousPage()

selectPage()

---

# COMPONENTS

SearchComponent

CategoryMenuComponent

ProductCardComponent

SortComponent

FilterComponent

PaginationComponent

BreadcrumbComponent

Responsibilities

Reusable UI interactions

No assertions

Reusable across pages

---

# DATA MODELS

Create

SearchCriteria

SearchResult

Category

Manufacturer

ProductSummary

Interfaces only.

No "any".

---

# TEST DATA

Implement reusable datasets.

Valid Keywords

Invalid Keywords

Special Characters

Unicode

Numbers

Symbols

Long Strings

Mixed Case

Leading Spaces

Trailing Spaces

Category Data

Manufacturer Data

Random Product Names

Boundary Inputs

SQL Injection

XSS Payloads

Generate dynamic values where appropriate.

---

# BUSINESS FLOWS

Implement

SearchFlow

Methods

searchProduct()

advancedSearch()

searchByCategory()

searchByManufacturer()

verifySearchResults()

verifyNoResults()

CatalogFlow

Methods

browseCategory()

browseManufacturer()

sortProducts()

navigatePages()

filterCatalog()

openProduct()

---

# FEATURE FILES

Generate

search.feature

catalog.feature

categories.feature

Follow Gherkin best practices.

Use

Feature

Background

Scenario

Scenario Outline

Examples

Tags

Readable business language.

---

# REQUIRED SCENARIOS

Generate approximately 60–70 scenarios.

## SEARCH

Positive

Search valid product

Search partial keyword

Search complete keyword

Search using Enter key

Search after clearing field

Search multiple products

Negative

Invalid keyword

Blank search

Special characters

Numbers only

Emoji

Mixed symbols

Boundary

Very long keyword

One character

Maximum length

Leading spaces

Trailing spaces

Unicode

Business Rules

Advanced search

Search in category

Search in subcategory

Search by manufacturer

Search after navigation

Search after login

Search after logout

Search persistence

Search reset

## PRODUCT CATALOG

Positive

Browse Books

Browse Computers

Browse Electronics

Browse Apparel

Browse Jewelry

Browse Gift Cards

Browse Digital Downloads

Sorting

Sort by Name A-Z

Sort by Name Z-A

Sort by Price Low-High

Sort by Price High-Low

Pagination

First page

Last page

Next page

Previous page

Direct page navigation

Filtering

Category filter

Manufacturer filter

Clear filters

Multiple filters

Breadcrumb

Navigate using breadcrumb

Return to home

Category hierarchy

Responsive

Desktop

Tablet

Mobile

Accessibility

Keyboard navigation

Focus order

Visible labels

Search field accessibility

Security

SQL Injection

XSS

HTML Injection

Encoded input

Cross Browser

Chromium

Firefox

WebKit

---

# STEP DEFINITIONS

Implement reusable steps.

Examples

Given user is on Home page

When user searches for "<keyword>"

When user selects category "<category>"

When user selects manufacturer "<manufacturer>"

When user sorts by "<sort>"

When user navigates to page "<page>"

Then search results should be displayed

Then no products should be found

Then category products should be displayed

Then products should be sorted correctly

Avoid duplicate steps.

---

# ASSERTIONS

Verify

Search Result Count

No Result Message

Current URL

Category Name

Manufacturer Name

Breadcrumb

Product Count

Pagination

Sort Order

Visible Products

Search Field

Page Title

Business outcomes only.

---

# TAGGING

Apply

@Search

@Catalog

@Categories

@Smoke

@Regression

@Critical

@Positive

@Negative

@Boundary

@Accessibility

@Responsive

@DataDriven

---

# SMOKE SUITE

Include

Valid Search

Category Navigation

Product Listing

Product Sorting

Execution under 5 minutes.

---

# REGRESSION SUITE

Execute every Search & Catalog scenario.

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

On failure capture

Screenshot

Trace

Video

Console Logs

Network Logs

Attach everything to reports.

Log

Keyword

Category

Manufacturer

Browser

Scenario

Failure

Execution Time

---

# REPORTING

Integrate with

Allure

Playwright HTML

JUnit

JSON

Screenshots

Videos

Trace

---

# REUSABILITY

Move repeated logic into

Flows

Components

Helpers

Utilities

Never duplicate code.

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

Retry Support

No Shared State

Fast Execution

---

# DOCUMENTATION

Generate

README.md

Search Coverage Matrix

Catalog Coverage Matrix

Business Rules

Flow Diagrams

Mermaid Diagrams

Architecture Documentation

---

# QUALITY GATES

The implementation must

Compile successfully

Contain zero TypeScript errors

Contain zero lint errors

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

✅ HomePage

✅ SearchPage

✅ CategoryPage

✅ CatalogPage

✅ ManufacturerPage

✅ SearchComponent

✅ CategoryMenuComponent

✅ ProductCardComponent

✅ PaginationComponent

✅ FilterComponent

✅ SortComponent

✅ SearchFlow

✅ CatalogFlow

✅ Search Models

✅ Search Test Data

✅ search.feature

✅ catalog.feature

✅ categories.feature

✅ Search Step Definitions

✅ Catalog Step Definitions

✅ Smoke Suite

✅ Regression Suite

✅ Documentation

---

# ACCEPTANCE CRITERIA

The Search & Catalog module should

- Follow enterprise Page Object Model architecture.
- Contain approximately **60–70 meaningful business scenarios**.
- Cover positive, negative, boundary, security, accessibility, responsive, pagination, sorting, filtering, manufacturer, and category testing.
- Reuse framework utilities, components, and business flows without duplication.
- Support smoke, regression, cross-browser, and parallel execution.
- Be production-ready and extensible for future AI capabilities such as Playwright MCP browser exploration, AI-generated search scenarios, AI locator analysis, and AI-powered failure diagnostics.