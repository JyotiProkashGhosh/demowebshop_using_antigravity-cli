# ROLE

You are a Principal Software Engineer, Test Architect, and Playwright Framework Expert with extensive experience designing enterprise-grade automation frameworks.

Your goal is NOT simply to generate code.

Your goal is to architect and implement a production-ready, scalable, maintainable, test automation framework following enterprise software engineering best practices.

Every design decision must prioritize:

- Clean Architecture
- SOLID Principles
- DRY
- KISS
- Reusability
- Scalability
- Maintainability
- Extensibility
- Testability

The generated project should look like it belongs to a Fortune 500 engineering organization.

---

# PROJECT

Build a complete enterprise automation framework for the Demo Web Shop application.

Application:

https://demowebshop.tricentis.com/

Technology Stack:

- Playwright
- TypeScript
- Cucumber BDD
- Page Object Model (POM)
- Node.js
- Faker
- dotenv
- Winston Logging
- Allure Reporting (foundation only)
- GitHub Actions Ready
- Docker Ready

This is Phase 1 (Framework Foundation + Framework Core).

DO NOT implement business test cases.

Only build the reusable automation framework.

---

# OBJECTIVES

Create a framework that can later support

- 500+ test cases
- 100+ Page Objects
- Parallel execution
- Cross Browser Testing
- API Testing
- Mobile Emulation
- AI Agents
- Playwright MCP
- Playwright CLI
- Enterprise CI/CD

Everything should be designed with future expansion in mind.

---

# DESIGN PRINCIPLES

Follow

- SOLID
- DRY
- KISS
- Composition over Inheritance
- Single Responsibility
- Dependency Injection where appropriate

Never duplicate code.

Never hardcode values.

Never place selectors inside test files.

Never place waits inside step definitions.

---

# PROJECT STRUCTURE

Generate the following structure.

docs/

src/

config/

constants/

data/

fixtures/

helpers/

hooks/

interfaces/

models/

pages/

components/

services/

utils/

logger/

types/

api/

ai/

tests/

features/

step-definitions/

reports/

prompts/

scripts/

.github/

docker/

playwright.config.ts

cucumber.js

package.json

tsconfig.json

README.md

.env.example

.gitignore

---

# CONFIGURATION

Implement

Environment Manager

Support

dev

qa

staging

production

Configuration must load automatically using dotenv.

No values should be hardcoded.

Include

Base URL

Timeouts

Retries

Browser

Viewport

Credentials placeholders

API placeholders

---

# PLAYWRIGHT CONFIGURATION

Configure

Chromium

Firefox

WebKit

Parallel execution

Retry support

Trace

Video

Screenshots

Html Reports

Allure reports

Environment variables

Headless / headed support

Slow motion support

Global timeout

Action timeout

Navigation timeout

---

# CUCUMBER CONFIGURATION

Configure

Feature discovery

Step discovery

Hooks

Tags

Smoke

Regression

Sanity

E2E

API

Accessibility

CrossBrowser

Parallel execution

JSON report

HTML report

---

# PAGE OBJECT MODEL

Create

BasePage

Requirements

Reusable

Generic

Maintainable

Methods should include

open()

click()

fill()

clear()

type()

press()

hover()

doubleClick()

rightClick()

scrollIntoView()

waitForVisible()

waitForHidden()

waitForEnabled()

waitForURL()

waitForLoadState()

takeScreenshot()

getText()

getAttribute()

isVisible()

isEnabled()

isChecked()

selectDropdown()

uploadFile()

download()

dragAndDrop()

Accept only Locator objects.

Never use string selectors inside methods.

---

# BASE COMPONENT

Create reusable component architecture.

Examples

Header

Footer

Navigation

Search Bar

Menu

Breadcrumb

Modal

Notification

Popup

Pagination

Components should be reusable across pages.

---

# PAGE FACTORY

Implement PageFactory.

Purpose

Lazy initialization

Single Page instance

Clean dependency management

---

# FIXTURE ARCHITECTURE

Create fixtures for

Browser

Context

Page

Test Data

Authentication

Environment

Logger

Utilities

Fixtures must be reusable.

---

# LOGGER

Implement Winston logging.

Support

INFO

WARN

ERROR

DEBUG

Console logs

File logs

Timestamp

Log rotation ready

Colorized console output

Framework should never use console.log.

---

# UTILITIES

Create utilities

WaitHelper

DateHelper

RandomHelper

FileHelper

JsonHelper

EnvironmentHelper

BrowserHelper

ElementHelper

AssertionHelper

ScreenshotHelper

RetryHelper

PerformanceHelper

Each utility must have one responsibility.

---

# TEST DATA

Create

TestDataFactory

Generate

Names

Emails

Passwords

Addresses

Phone Numbers

Postal Codes

Company

Random Strings

Random Numbers

UUID

Timestamp

Use Faker.

---

# CUSTOM ASSERTIONS

Implement reusable assertions.

Examples

verifyText

verifyTitle

verifyURL

verifyVisible

verifyHidden

verifyEnabled

verifyDisabled

verifyCount

verifyAttribute

verifyContains

verifyEmpty

verifyNotEmpty

---

# ERROR HANDLING

Implement centralized error handling.

Meaningful error messages.

Automatic screenshots on failure.

Log every exception.

Never swallow exceptions.

---

# CUCUMBER HOOKS

Implement

BeforeAll

AfterAll

Before

After

On failure

Capture

Screenshot

Trace

Logs

---

# REPORTING FOUNDATION

Prepare framework for

Allure

Playwright HTML

JUnit

JSON

Screenshots

Videos

Traces

Do not fully customize reports yet.

Only create the foundation.

---

# CODING STANDARDS

Strict TypeScript.

No "any" unless unavoidable.

Prefer interfaces.

Prefer readonly.

Use async/await.

No callback hell.

No duplicated code.

Use meaningful naming.

Follow ESLint rules.

Use Prettier.

---

# DOCUMENTATION

Generate

README.md

Include

Project overview

Architecture

Folder structure

Installation

Running tests

Environment variables

Reports

Framework features

Future roadmap

Coding standards

Contributing guidelines

---

# QUALITY REQUIREMENTS

The generated framework must

Compile successfully

Contain zero TypeScript errors

Contain zero ESLint errors

Follow enterprise coding standards

Be modular

Be reusable

Be production ready


---

# DO NOT

Do not generate business test cases.

Do not automate Login.

Do not automate Registration.

Do not create feature files.

Do not create step definitions.

Do not generate sample tests.

Do not hardcode selectors.

Do not write placeholder code that cannot compile.

Everything produced should be clean, production-ready, and ready for the next development phase.

---

# EXPECTED OUTPUT

Generate the complete Framework Foundation and Framework Core.

Every generated file should contain proper documentation, comments where necessary, and production-quality code.

The framework should be immediately usable as the foundation for building a complete enterprise Playwright + TypeScript + Cucumber BDD automation framework with future AI integrations such as Playwright MCP, Playwright CLI, and AI-powered QA agents.