# AI Integrations Architecture

This directory outlines the interfaces, plans, and prompt strategies for integrating AI-powered testing agents, Playwright Model Context Protocol (MCP) servers, and Playwright CLI agents with this automation framework.

## Roadmap & Features

1. **Playwright Model Context Protocol (MCP) Server**:
   - Provide an MCP toolset that exposes page models, test runner controls, and test-data factories to LLMs.
   - Let AI agents run tests, extract results, and inspect failed logs in real-time.

2. **Self-Healing Locator Agent**:
   - Ingest failures from the `ScreenshotHelper` and logs from `winston`.
   - Use visual and DOM structure diffing to auto-correct locator definitions in POM structures.

3. **Autonomous Step-Definition Generation**:
   - Convert natural language cucumber `.feature` descriptions into fully functional step-definitions leveraging `BasePage` methods.

## Directory Structure

- `src/ai/mcp/` - Future MCP server implementation (e.g. tools for launching tests, reading steps).
- `src/ai/self-healing/` - Auto-locator repair engine based on AST manipulation.
