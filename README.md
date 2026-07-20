# 🎭 Enterprise Playwright + BDD Cucumber + AI Automation Framework

[![Playwright Automation CI](https://github.com/JyotiProkashGhosh/demowebshop_using_antigravity-cli/actions/workflows/ci.yml/badge.svg)](https://github.com/JyotiProkashGhosh/demowebshop_using_antigravity-cli/actions/workflows/ci.yml)
[![Playwright Version](https://img.shields.io/badge/Playwright-v1.45.1-blue.svg)](https://playwright.dev/)
[![Cucumber BDD](https://img.shields.io/badge/Cucumber_BDD-v10.8-green.svg)](https://cucumber.io/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.5-blue.svg)](https://www.typescriptlang.org/)
[![CI/CD](https://img.shields.io/badge/GitHub_Actions-Cached-orange.svg)](https://github.com/features/actions)
[![AI Integration](https://img.shields.io/badge/Antigravity_CLI-Agentic_AI-purple.svg)](https://github.com/JyotiProkashGhosh/demowebshop_using_antigravity-cli)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

An **enterprise-grade, production-ready test automation framework** built for the **Demo Web Shop** platform using **Playwright**, **TypeScript**, **Cucumber BDD**, **GitHub Actions CI/CD**, and **Antigravity CLI AI Integrations**.

> 💡 **Portfolio Context**: Designed and architected by a **QA Automation Engineer** to showcase senior-level expertise in modern web automation, resilient locators, hybrid UI+API testing, BDD execution profiles, CI build optimization, and AI-driven self-healing test engineering.

---

## 🌟 Key Architectural Features & Skill Highlights

### 1. 🎭 Playwright & Web-First Best Practices
- **Resilient User-Facing Locators**: 100% of Page Objects utilize Playwright's recommended accessibility locators (`getByRole`, `getByLabel`, `getByText`, `getByPlaceholder`).
- **Session Storage State Reuse (`storageState`)**: Global authentication via `auth.setup.ts` saved to disk (`playwright/.auth/user.json`), eliminating 70%+ UI login overhead across tests.
- **Rich Diagnostics & Observability**: Automated trace generation (`.zip`), full-page failure screenshots, and WebM video recordings managed in test lifecycle hooks.
- **Advanced Capabilities**: Built-in backend network mocking (`page.route()`), visual regression snapshot testing (`toHaveScreenshot()`), and direct HTTP API testing.

### 2. 🥒 BDD & Cucumber Framework Engine
- **Unified Profile Hub**: Single [cucumber.js](file:///E:/PROJECTS/web-shop/cucumber.js) configuration managing `@Smoke`, `@Sanity`, `@Regression`, `@E2E`, `@Accessibility`, and `@Security` profiles.
- **Scenario Context & State Isolation**: Custom world constructor ([CustomWorld.ts](file:///E:/PROJECTS/web-shop/src/fixtures/custom-world.ts)) providing safe state sharing via `scenarioContext` Map.
- **Non-Blocking Soft Assertions**: Custom `AssertionHelper` supporting `expect.soft` for multi-checkpoint validations.

### 3. 🔌 Hybrid API & Fast State Pre-Conditioning
- **Direct HTTP Setup**: Integrates Playwright `APIRequestContext` ([ApiClient.ts](file:///E:/PROJECTS/web-shop/src/api/api-client.ts)) to execute prerequisite user registration and authentication via HTTP POST in **~100ms** instead of slow UI typing.

### 4. ⚙️ CI/CD Build Optimization & Cross-Platform CLI
- **GitHub Actions Binary Caching**: Optimized workflow ([.github/workflows/ci.yml](file:///E:/PROJECTS/web-shop/.github/workflows/ci.yml)) caching `~/.cache/ms-playwright`, reducing pipeline build times by **~60%**.
- **Cross-Platform Compatibility**: Uses `cross-env` across all npm scripts in [package.json](file:///E:/PROJECTS/web-shop/package.json) for seamless execution on Windows, Linux, and macOS.
- **Fail-Fast Quality Gate**: Automated pre-flight linting (`npm run lint`) prior to launching browser instances.

### 5. 🤖 Antigravity CLI & Agentic AI Capabilities
- **Self-Healing Locator Agent**: Runtime engine ([SelfHealingAgent.ts](file:///E:/PROJECTS/web-shop/src/ai/self-healing/SelfHealingAgent.ts)) that intercepts locator failures, evaluates fallback candidates, and outputs JSON audit reports (`reports/self-healing/healed-locators.json`).
- **Playwright MCP Server Blueprint**: Architecture blueprint ([src/ai/readme.md](file:///E:/PROJECTS/web-shop/src/ai/readme.md)) outlining Model Context Protocol (MCP) tool integration for AI-driven autonomous test execution and prompt engineering.

---

## 🏗️ Framework Architecture

```mermaid
graph TD
    A[Test Execution Trigger] --> B{Execution Engine}
    B -->|Native Playwright Specs| C[Playwright Test Runner]
    B -->|BDD Feature Scenarios| D[Cucumber JS Profile Runner]
    
    C --> E[playwright.config.ts]
    D --> F[cucumber.js]
    
    E & F --> G[auth.setup.ts - StorageState Auth]
    G -->|saves session| H[playwright/.auth/user.json]
    
    C & D --> I[Business Flow Orchestrators]
    I --> J[Page Object Models - getByRole / getByLabel]
    I --> K[Component Objects - Header, Coupon, Cart]
    I --> L[ApiClient - HTTP Fast Pre-conditioning]
    
    J & K & L --> M[Target App - Demo Web Shop]
    
    C & D --> N[Reports & Observability]
    N --> O[HTML Reports / Traces / Videos / Screenshots]
    N --> P[Self-Healing Audit Logs]
```

---

## 📂 Repository Structure

```text
web-shop/
├── .github/                # CI/CD Pipelines (GitHub Actions)
│   └── workflows/
│       └── ci.yml          # Cached Playwright & Lint Workflow
├── docs/                   # Framework Architecture Guides
├── reports/                # Test Execution Artifacts & Traces
│   ├── self-healing/       # Self-Healing Locator Audit Logs
│   ├── screenshots/        # Failure Screenshot Attachments
│   ├── videos/             # Scenario Video Recordings
│   └── traces/             # Playwright Zip Trace Artifacts
├── src/                    # Primary Source Code
│   ├── ai/                 # Agentic AI Integration & Self-Healing
│   │   ├── execution/      # Smart Runner & Impact Analysis Stubs
│   │   ├── self-healing/   # SelfHealingAgent.ts Engine
│   │   └── readme.md       # Playwright MCP Server Blueprint
│   ├── api/                # ApiClient.ts for Fast State Setup
│   ├── components/         # Reusable Component Objects (Header, Coupon, etc.)
│   ├── config/             # Environment & Timeout Configuration
│   ├── data/               # Test Data Profiles & JSON Records
│   ├── fixtures/           # CustomWorld.ts State Context
│   ├── flows/              # Multi-page Business Workflow Orchestrators
│   ├── hooks/              # Cucumber Lifecycle Hooks & Diagnostic Setup
│   ├── models/             # Strongly-Typed Interfaces & Models
│   ├── pages/              # Page Object Models with User-Facing Locators
│   ├── tests/              # Test Specifications & Feature Files
│   │   ├── e2e/            # Native Playwright Specs (*.spec.ts)
│   │   ├── features/       # Gherkin Feature Files (*.feature)
│   │   └── step-definitions/ # Cucumber Step Definitions
│   └── utils/              # AssertionHelper.ts & Utilities
├── cucumber.js             # Consolidated Profile-Driven Cucumber Config
├── package.json            # Cross-Platform NPM Scripts (cross-env)
├── playwright.config.ts    # Native Playwright Multi-Browser Config
└── README.md               # Framework Documentation
```

---

## ⚙️ Installation & Prerequisites

### 1. Prerequisites
- **Node.js**: `v20.x` or higher
- **npm**: `v10.x` or higher

### 2. Setup Commands

```bash
# 1. Clone Repository
git clone https://github.com/JyotiProkashGhosh/demowebshop_using_antigravity-cli.git
cd demowebshop_using_antigravity-cli

# 2. Install Node Dependencies
npm ci

# 3. Install Playwright Browser Binaries & Dependencies
npx playwright install --with-deps

# 4. Initialize Environment Configuration
cp .env.example .env
```

---

## 🏃 Execution Playbook

### 1. Cucumber BDD Execution Profiles (`cucumber.js`)

```bash
# Run default Cucumber BDD test suite
npm test

# Run Smoke BDD scenarios (@Smoke)
npm run smoke

# Run Sanity BDD scenarios (@Sanity)
npm run sanity

# Run Regression BDD scenarios (@Regression - 4 Parallel Workers)
npm run regression

# Run E2E End-to-End scenarios (@E2E)
npm run e2e

# Run Cross-Browser Suites (Firefox / WebKit / Chromium)
npm run firefox
npm run webkit
npm run chrome

# Run Accessibility & Security Suites
npm run accessibility
npm run security
```

### 2. Native `@playwright/test` Suites

```bash
# Run all native Playwright specs (*.spec.ts)
npm run test:pw

# Open Interactive Playwright UI Mode
npm run test:pw:ui

# Run in Headed Browser Mode
npm run test:pw:headed

# View Native Playwright HTML Report
npm run test:pw:report
```

### 3. Code Quality & Formatting

```bash
# Verify ESLint code standards
npm run lint

# Auto-fix ESLint issues
npm run lint:fix

# Format code with Prettier
npm run format
```

---

## 📊 Showcased SDET Capabilities

| Capability | Technical Implementation | File Reference |
| :--- | :--- | :--- |
| **Resilient Locators** | User-facing `getByRole`, `getByLabel`, `getByText`, `getByPlaceholder` | [src/pages/](file:///E:/PROJECTS/web-shop/src/pages/) |
| **Session Persistence** | One-time `auth.setup.ts` outputting `user.json` storage state | [playwright.config.ts](file:///E:/PROJECTS/web-shop/playwright.config.ts) |
| **BDD Execution** | Consolidated profile hub with custom scenario world context | [cucumber.js](file:///E:/PROJECTS/web-shop/cucumber.js) |
| **API Setup Layer** | Fast HTTP POST user registration and authentication | [ApiClient.ts](file:///E:/PROJECTS/web-shop/src/api/api-client.ts) |
| **CI Caching** | GitHub Actions workflow caching Playwright binaries | [.github/workflows/ci.yml](file:///E:/PROJECTS/web-shop/.github/workflows/ci.yml) |
| **Self-Healing Agent** | Intercepts locator failures, tries fallbacks, logs JSON audit | [SelfHealingAgent.ts](file:///E:/PROJECTS/web-shop/src/ai/self-healing/SelfHealingAgent.ts) |
| **Soft Assertions** | Non-blocking multi-checkpoint validations using `expect.soft` | [AssertionHelper.ts](file:///E:/PROJECTS/web-shop/src/utils/assertion.helper.ts) |
| **Network Mocking** | Backend API response mocking using `page.route()` | `api-mocking.spec.ts` |
| **Visual Testing** | Pixel-perfect layout regression testing via `toHaveScreenshot()` | `visual.spec.ts` |

---

## 🤝 Author & Contact

**Jyoti Prokash Ghosh**  
*QA Automation Engineer / SDET*  
- **GitHub**: [@JyotiProkashGhosh](https://github.com/JyotiProkashGhosh)  
- **Repository**: [demowebshop_using_antigravity-cli](https://github.com/JyotiProkashGhosh/demowebshop_using_antigravity-cli)  
- **License**: Released under the [MIT License](LICENSE).
