# Demo Web Shop - Enterprise Test Automation Framework

An enterprise-grade, scalable, and maintainable test automation framework built for the **Demo Web Shop** application using Playwright, TypeScript, and Cucumber BDD.

---

## 🚀 Project Overview

This framework is built using industry-standard design patterns to ensure reliability, ease of maintenance, and scalability for 500+ test cases. It integrates **Behavior-Driven Development (BDD)** via Cucumber with **Playwright's** ultra-fast browser execution capabilities, wrapped in a strongly-typed **TypeScript** architecture.

---

## 🏗️ Architecture

```mermaid
graph TD
    A[Cucumber Runner] --> B(Cucumber Hooks)
    B --> C(Custom World Context)
    C --> D(PageFactory)
    D --> E(Page Objects)
    D --> F(Component Objects)
    E --> G(BasePage)
    F --> H(BaseComponent)
    G --> I(Playwright API)
    H --> I
    C --> J(Logger - Winston)
    C --> K(AssertionHelper)
    C --> L(TestDataFactory)
```

For more in-depth architectural choices, refer to [docs/architecture.md](file:///E:/PROJECTS/web-shop/docs/architecture.md).

---

## 📂 Folder Structure

```text
web-shop/
├── .github/                # CI/CD Workflows
│   └── workflows/
│       └── ci.yml          # GitHub Actions Pipeline
├── docs/                   # Architectural and Framework Documentation
│   └── architecture.md
├── docker/                 # Containerization Configs
│   ├── Dockerfile
│   └── docker-compose.yml
├── prompts/                # AI QA Agent system prompts and instruction sets
│   └── ai-qa-agent.md
├── reports/                # Local Test Execution Reports (Screenshots, Videos, Traces)
├── scripts/                # Helper shell and javascript tasks
├── src/                    # Primary Source Code
│   ├── ai/                 # Hook points for AI context and MCP integrations
│   ├── api/                # REST API Clients for BDD API testing
│   ├── components/         # Reusable UI components (Header, Footer, Navigation)
│   ├── config/             # Environment manager configurations
│   ├── constants/          # Static routes and global selectors key
│   ├── data/               # Dynamic mock data generators using Faker
│   ├── fixtures/           # Cucumber World setups and context extensions
│   ├── helpers/            # Base business logic wrappers
│   ├── hooks/              # Scenario-scoped browser setups & tear-downs
│   ├── interfaces/         # Framework actions contracts
│   ├── logger/             # Winston Logger with rolling file transports
│   ├── models/             # Strongly typed entities representation
│   ├── pages/              # Page Object models implementing BasePage
│   ├── services/           # Backend API consumer definitions
│   ├── tests/              # Test suites
│   │   ├── features/       # Gherkin feature files
│   │   └── step-definitions/ # Cucumber step definition mappings
│   ├── types/              # TS utility types
│   └── utils/              # Clean utility helpers (Wait, Date, Retry, Assertions)
├── .env.example            # Environment variables template
├── .gitignore              # Files ignored by Git
├── cucumber.js             # Cucumber runner configuration
├── package.json            # Dependencies and scripts definitions
├── playwright.config.ts    # Native Playwright runner configuration
├── README.md               # Framework documentation
└── tsconfig.json           # TypeScript configuration
```

---

## 🛠️ Installation

### Prerequisites

- [Node.js](https://nodejs.org/) (v20+ recommended)
- [npm](https://www.npmjs.com/) (installed automatically with Node)

### Setup Steps

1. **Clone the Repository**:
   ```bash
   git clone <repository-url>
   cd web-shop
   ```

2. **Install Dependencies**:
   ```bash
   npm install
   ```

3. **Install Browser Binaries**:
   ```bash
   npx playwright install --with-deps
   ```

4. **Initialize Environment Configuration**:
   ```bash
   cp .env.example .env
   ```

---

## ⚙️ Environment Variables

The framework's configuration is managed dynamically by the `EnvironmentManager` using `.env` files. Modify the following parameters in your `.env` file to customize execution behavior:

| Key | Description | Default / Supported Values |
|-----|-------------|----------------------------|
| `NODE_ENV` | Application Environment | `dev`, `qa`, `staging`, `production` |
| `BASE_URL` | Application home page | `https://demowebshop.tricentis.com/` |
| `BROWSER` | Browser for execution | `chromium`, `firefox`, `webkit` |
| `HEADLESS` | Run in headless mode | `true`, `false` |
| `SLOW_MO` | Delay between actions (ms) | `0` |
| `LOG_LEVEL` | Level of console logging | `error`, `warn`, `info`, `debug` |
| `PLAYWRIGHT_TRACE` | Playwright tracing | `on`, `off`, `retain-on-failure` |
| `PLAYWRIGHT_VIDEO` | Screen recording | `on`, `off`, `retain-on-failure` |
| `PLAYWRIGHT_SCREENSHOT` | Screenshot capture | `on`, `off`, `only-on-failure` |

---

## 🏃 Running Tests

The test suite can be run via npm script scripts:

```bash
# Run all Cucumber feature files
npm test

# Run smoke tests
npm run test:smoke

# Run regression tests
npm run test:regression

# Format codebase (Prettier)
npm run format

# Lint codebase (ESLint)
npm run lint
```

### Running with Docker

Run the entire test suite in a containerized, headless Chrome browser matching your local `.env`:

```bash
docker-compose -f docker/docker-compose.yml up --build
```

---

## 📊 Reports

Upon completion, test executions generate multiple reports inside the `reports/` folder:

- **HTML Report**: `reports/cucumber-report.html` (Interactive browser-based results page).
- **JSON Report**: `reports/cucumber-report.json` (Used for CI/CD visualizations).
- **Screenshots**: Failed scenarios capture full-page views under `reports/screenshots/`.
- **Videos**: Recorded browser trials stored under `reports/videos/`.
- **Traces**: Full Playwright trace files (.zip) located under `reports/traces/`. Use [Trace Viewer](https://trace.playwright.dev/) to inspect them.

---

## ✨ Framework Features

- **Strict Page Object Model**: Page interactions only accept locator objects. Selectors are kept in page objects, keeping step definitions and assertions clear of selector details.
- **Enterprise-Grade Logging**: Winston-driven logging configured with rolling files. Log levels are dynamically set from environmental config.
- **Lazy Initialization**: The `PageFactory` ensures page object instances are initialized only when requested and cached thereafter.
- **Robust Error Handling**: Catch blocks capture stack traces, saving snapshots, logs, and trace zips automatically before propagating errors.
- **Reusable Custom Assertions**: Common assertions wrapped in `AssertionHelper` log pass/fail status to the console.
- **Flexible Test Data Management**: Built-in `TestDataFactory` wraps Faker to provide dynamic, random, and valid user address, phone, and name records.
- **CI/CD Integration**: Pre-configured GHA pipelines with support for browser caching.

---

## 🛠️ Coding Standards

- **Strict TypeScript**: TypeScript compile options have `strict: true` and `noImplicitAny: true` enabled.
- **No Callback Hell**: Always use `async/await` for asynchronous code.
- **Single Responsibility (SRP)**: Each helper and utility handles exactly one domain of logic.
- **No Hardcoded Values**: Use env variables, `constants/` files, or the `TestDataFactory` for variables and values.

---

## 🗺️ Future Roadmap

- **API Integration**: Link API tests to BDD steps using the `ApiClient`.
- **Allure Dashboards**: Connect Allure reports to display test execution dashboards.
- **AI QA Agents**: Incorporate AI-powered QA agents to write tests or heal locator selectors dynamically.
- **Playwright MCP Server**: Provide model-context-protocol hooks to interact with LLMs in real-time.
