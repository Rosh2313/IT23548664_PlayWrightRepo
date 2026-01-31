# ITPM-Assignment-01-TestRealWorldSystem

# StudentID - IT23548664

# Group - Y3.S1.WD.IT.02.01

In this project, I tested a real-world web system using automated testing.The selected system is SwiftTranslator (https://www.swifttranslator.com).
 I wrote test cases to identify which conditions the system passes and fails. I used over 35 test cases and the Playwright tool for automated testing.

## Added Dependencies

- "@playwright/test": "^1.58.1"
- "@types/node": "^25.1.0"

## How to Run Project

1. Clone the project
2. If your PC does not have Node.js, install Node.js
3. In the terminal, install Playwright (command: `npm init playwright@latest`)
4. Choose "JavaScript"
5. Choose where to put your end-to-end tests: `tests`

## How to Run Tests

### Run Positive and Negative Test Cases

```bash
npx playwright test tests/tests.spec.js --project=chromium --headed
```

### Run UI Test Cases

```bash
npx playwright test tests/tests.spec.js --project=chromium --headed
```

### View Test Report

In the terminal, type:

```bash
npx playwright show-report
```


