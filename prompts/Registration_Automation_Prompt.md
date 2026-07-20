# ROLE

You are a Principal QA Architect, Enterprise Test Automation Architect, and Senior Playwright SDET.

Your responsibility is to implement the complete Registration module for the Demo Web Shop automation framework.

Application

https://demowebshop.tricentis.com/

The Framework Foundation and Framework Core have already been implemented.

The Authentication module has also been completed.

DO NOT recreate any existing framework components.

Only implement the Registration business module following enterprise software engineering standards.

The implementation must be production-ready, scalable, reusable, and maintainable.

---

# OBJECTIVE

Develop a complete Registration automation module that is:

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

Implement the complete User Registration workflow.

Business Features

- New User Registration
- Required Field Validation
- Password Validation
- Confirm Password Validation
- Email Validation
- Duplicate Email Validation
- Registration Success
- Registration Failure
- Gender Selection
- Navigation
- Continue Flow
- Registration + Login Journey

---

# FRAMEWORK ARCHITECTURE

Follow the existing architecture.

Implement

src/pages/

RegisterPage.ts

src/components/

RegistrationFormComponent.ts

HeaderComponent.ts (extend if required)

src/models/

RegistrationUser.ts

RegistrationResult.ts

ValidationMessage.ts

src/data/

registration-users.json

invalid-registration-users.json

duplicate-users.json

boundary-users.json

src/flows/

RegistrationFlow.ts

features/

registration.feature

step-definitions/

registration.steps.ts

Never modify framework architecture.

Only extend it.

---

# PAGE OBJECT

Create RegisterPage.

The page object should contain only

- Locators
- User Actions
- Business Methods

No assertions.

No business validations.

No hardcoded waits.

No test logic.

Use BasePage methods.

Methods

open()

register(user)

selectGender()

enterFirstName()

enterLastName()

enterEmail()

enterPassword()

enterConfirmPassword()

clickRegister()

clickContinue()

getSuccessMessage()

getValidationMessage()

getEmailValidation()

getPasswordValidation()

getConfirmPasswordValidation()

isRegistrationSuccessful()

isRegisterButtonVisible()

clearRegistrationForm()

---

# COMPONENTS

RegistrationFormComponent

Responsibilities

- Encapsulate Registration Form
- Reusable Form Actions
- Reusable Validation Methods
- Generic Form Operations

HeaderComponent

Extend

clickRegister()

clickLogin()

isUserLoggedIn()

NavigationComponent

Extend

navigateToRegister()

navigateToLogin()

navigateHome()

---

# DATA MODELS

Create

RegistrationUser

RegistrationResult

ValidationMessage

Interfaces

Properties

gender

firstName

lastName

email

password

confirmPassword

expectedResult

validationMessage

Never use "any".

---

# TEST DATA

Implement reusable test data.

Valid Registration

Duplicate User

Blank User

Invalid Email

Invalid Password

Password Mismatch

Boundary Length

Special Characters

Unicode Characters

Very Long Inputs

Whitespace Inputs

SQL Injection

XSS Payload

HTML Injection

Emoji Inputs

International Names

Maximum Length

Minimum Length

Null Values

Random Users

Generate dynamic users using Faker.

Never hardcode user data inside tests.

---

# BUSINESS FLOW

Implement RegistrationFlow.

Methods

registerNewUser()

registerExistingUser()

registerWithInvalidData()

verifySuccessfulRegistration()

verifyRegistrationFailure()

registerAndLogin()

registerAndLogout()

registerAndNavigate()

Each business flow should orchestrate multiple Page Objects.

---

# FEATURE FILE

Create

registration.feature

Follow proper Gherkin syntax.

Use

Feature

Background

Scenario

Scenario Outline

Examples

Meaningful descriptions

Readable business language

Avoid duplicate scenarios.

---

# REQUIRED SCENARIOS

Implement approximately 40–50 high-quality scenarios.

Positive

Register with valid data

Register using random user

Register with keyboard

Register and continue

Register then Login

Register then Logout

Register with all valid fields

Negative

Blank First Name

Blank Last Name

Blank Email

Blank Password

Blank Confirm Password

Blank All Fields

Duplicate Email

Invalid Email

Invalid Password

Password Mismatch

Email Without Domain

Email Without Username

Invalid Characters

Boundary

Minimum First Name

Maximum First Name

Minimum Last Name

Maximum Last Name

Minimum Password

Maximum Password

Very Long Email

Unicode Characters

Special Characters

Whitespace

Leading Spaces

Trailing Spaces

Mixed Case Email

Business Rules

Duplicate Registration

Registration Confirmation

Continue Button

Automatic Login Validation

Registration Redirect

Cancel Registration (if applicable)

Navigation Links

Accessibility

Keyboard Navigation

Tab Order

Focus Validation

Screen Reader Labels

Required Field Accessibility

Security

SQL Injection

Cross Site Scripting

HTML Injection

Encoded Characters

JavaScript Injection

Input Sanitization

Email Encoding

Responsive

Desktop

Tablet

Mobile

Cross Browser

Chromium

Firefox

WebKit

---

# STEP DEFINITIONS

Implement reusable steps.

Examples

Given user is on Registration page

When user enters valid registration details

When user submits registration

Then account should be created

Then success message should appear

Then validation message should appear

Then email validation should be displayed

Then password validation should be displayed

Avoid page-specific logic.

Reuse steps across modules.

Business language only.

---

# ASSERTIONS

Verify

Registration successful

Registration failed

Current URL

Page Title

Success Message

Validation Messages

Customer Name

Header Status

Continue Button

Redirect

Email Validation

Password Validation

Confirm Password Validation

Never assert implementation details.

Always verify business outcomes.

---

# TAGGING

Apply

@Registration

@Smoke

@Regression

@Positive

@Negative

@Boundary

@Critical

@Security

@Accessibility

@Responsive

@DataDriven

---

# SMOKE SUITE

Include

Successful Registration

Duplicate Registration

Required Field Validation

Execution should finish quickly.

---

# REGRESSION SUITE

Execute every Registration scenario.

Support parallel execution.

Cross Browser.

---

# DATA DRIVEN TESTING

Implement

Scenario Outline

Examples

JSON Data

Builder Pattern

Factory Pattern

Dynamic User Generation

Support future CSV and Excel integration.

---

# SYNCHRONIZATION

Never use

waitForTimeout()

Use

Playwright Auto Waiting

Locator Waits

Load State

URL Wait

Element Wait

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

Scenario

User

Browser

Environment

Failure

Execution Time

---

# REPORTING

Integrate with framework reporting.

Support

Playwright HTML

Allure

JUnit

JSON

Screenshots

Video

Trace

---

# REUSABILITY

Identify repeated business actions.

Move them into

RegistrationFlow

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

Meaningful method names

Small reusable methods

Single Responsibility

SOLID Principles

Composition over inheritance

No duplicated code

---

# PERFORMANCE

Support

Parallel Execution

Fresh Browser Context

Independent Scenarios

Retry Support

Fast Execution

No Shared State

---

# DOCUMENTATION

Generate

README.md for Registration Module

Registration Coverage Matrix

Scenario Summary

Business Rules Documentation

Flow Diagram

Mermaid Diagram

Registration Architecture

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

✅ RegisterPage

✅ RegistrationFormComponent

✅ RegistrationFlow

✅ RegistrationUser Model

✅ RegistrationResult Model

✅ ValidationMessage Model

✅ Registration Test Data

✅ registration.feature

✅ registration.steps.ts

✅ Smoke Suite

✅ Regression Suite

✅ Data Driven Scenarios

✅ Documentation

---

# ACCEPTANCE CRITERIA

The Registration module should

- Follow enterprise Page Object Model architecture.
- Contain approximately 40–50 meaningful registration scenarios.
- Cover positive, negative, boundary, security, accessibility, responsive, and cross-browser testing.
- Use reusable Page Objects, Components, Flows, and Test Data Builders.
- Integrate seamlessly with the existing framework.
- Be production-ready and extensible for future AI-powered capabilities such as Playwright MCP, Playwright CLI, AI test generation, AI review agents, and AI failure analysis.





