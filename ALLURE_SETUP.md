# Allure Report Setup Guide

This project uses Allure Reports with Playwright for comprehensive test reporting.

## Prerequisites

- Node.js installed
- Java installed (required for Allure command-line tool)
- Allure command-line tool installed globally

## Installation Steps

### 1. Install Allure CLI (if not already installed)

```bash
npm install -g allure-commandline
```

Or using Scoop (Windows):
```bash
scoop install allure
```

Or using Chocolatey (Windows):
```bash
choco install allure
```

### 2. Install Project Dependencies

```bash
npm install
```

## Running Tests and Generating Reports

### Run all tests with Allure reporting:
```bash
npm run allure:report
```

### Run tests only:
```bash
npm test
```

### Generate Allure report from existing results:
```bash
npm run allure:generate
```

### Open the Allure report in browser:
```bash
npm run allure:open
```

### Clean Allure results and reports:
```bash
npm run allure:clean
```

## Project Structure

- `tests/` - Test files
- `pages/` - Page Object Models
- `allure-results/` - Allure test results (generated after test runs)
- `allure-report/` - Generated Allure HTML report
- `playwright.config.js` - Playwright configuration with Allure reporter

## Notes

- The `allure-results` folder is populated after each test run
- The `allure-report` folder contains the generated HTML report
- Allure automatically captures screenshots and logs from test failures
