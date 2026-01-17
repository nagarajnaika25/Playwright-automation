# Login Web App E2E Tests (Playwright + JavaScript)

This project contains end-to-end tests for a login-based web application using Playwright and JavaScript.
The tests target the public demo app at https://www.saucedemo.com.

## Prerequisites

- Node.js (LTS version recommended)
- npm

## Setup

Install dependencies:

```bash
npm install
npx playwright install
```

## Running tests

Run all tests in headless mode:

```bash
npm test
```

Run tests in headed mode:

```bash
npm run test:headed
```

Open Playwright UI mode:

```bash
npm run test:ui
```
