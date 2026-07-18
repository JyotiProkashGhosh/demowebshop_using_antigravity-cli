# Test Automation Architecture

This document describes the high-level architecture of the enterprise automation framework built for Demo Web Shop.

## Architecture Overview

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

### Components

1. **Environment Manager (`src/config/environment.ts`)**:
   Loads configurations via `dotenv`, validates them, and exposes a strongly-typed config object.
   
2. **Logger (`src/logger/logger.ts`)**:
   Built on Winston, implements level logging (info, error, debug, warn) with logs rotation.

3. **BasePage (`src/pages/base-page.ts`)**:
   Provides low-level wrapper methods for Playwright actions. It strictly accepts `Locator` objects, enforcing encapsulation.

4. **BaseComponent (`src/components/base-component.ts`)**:
   Enables scoping UI structures (like Headers or Footers) within sub-trees of the page.

5. **PageFactory (`src/pages/page-factory.ts`)**:
   Lazily instantiates and caches page object classes, keeping a single instance per test.

6. **Custom World (`src/fixtures/custom-world.ts`)**:
   Shares Playwright session state, page factory, and contexts between BDD steps.

7. **Utilities & Custom Assertions (`src/utils/`)**:
   Provide common helpers (Wait, Date, Random, File, JSON) and custom assertions wrapped with logging.
