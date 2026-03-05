# Syook
Playwright Automation  suite for https://bugbash.syook.com/
# ShopHub Pro - Playwright UI Automation Framework

End-to-end UI automation framework for **ShopHub Pro** (https://bugbash.syook.com/) built with **Playwright** and **JavaScript**, following the **Page Object Model (POM)** design pattern.

## Project Structure

```
├── config/
│   └── env.config.js          # Environment configuration (URL, timeouts, workers)
├── pages/
│   ├── BasePage.js             # Base page with common methods
│   ├── LoginPage.js            # Login page object model
│   ├── DashboardPage.js        # Dashboard page object model
│   └── index.js                # Page exports
├── tests/
│   └── login.spec.js           # Login functionality tests
├── test-data/
│   └── login-data.json         # Test data for data-driven testing
├── bug-report.csv              # Categorized bug report
├── playwright.config.js        # Playwright configuration
├── package.json                # Dependencies and scripts
└── README.md                   # This file
```

## Prerequisites

- **Node.js** >= 18.x
- **npm** >= 9.x

## Setup & Installation

```bash
# Clone the repository
git clone <repository-url>
cd PlayWright

# Install dependencies
npm install

# Install Playwright browsers
npx playwright install
```

## Running Tests

### All Tests (Cross-Browser)
```bash
npm test
```

### Single Browser
```bash
npm run test:chromium
npm run test:firefox
npm run test:webkit
```

### Headed Mode (Visible Browser)
```bash
npm run test:headed
```

### Debug Mode
```bash
npm run test:debug
```

### Login Tests Only
```bash
npm run test:login
```

### Environment Variables
```bash
# Override base URL
BASE_URL=https://bugbash.syook.com/ npm test

# Run headless (default) or headed
HEADLESS=false npm test

# Set parallel workers
WORKERS=5 npm test
```

## Test Reports

### View HTML Report
```bash
npm run report
```

Reports are generated in the `playwright-report/` directory after each test run.

### Artifacts on Failure
- **Screenshots**: Captured automatically on test failure
- **Videos**: Recorded and retained on failure
- **Traces**: Generated on first retry for debugging

## Test Coverage

### Login Functionality
| Test Category | Tests |
|---|---|
| UI Elements | Login form visibility, page title, required fields, default values, demo accounts |
| Positive Flows | Admin login, User login, Guest login, dashboard verification, logout |
| Negative Flows | Wrong email+password, valid email+wrong password, wrong email+valid password, SQL injection, spaces in email |
| Empty Fields | Both empty, empty email, empty password |
| Email Validation | Missing @, missing domain, spaces in email |
| Boundary Tests | Short password, long email, special characters |
| Remember Me | Check/uncheck toggle |
| Data-Driven | All 3 account types with login-logout cycle |

## Test Accounts

| Role | Email | Password |
|---|---|---|
| Admin | admin@shophub.com | admin123 |
| User | user@example.com | user123 |
| Guest | guest@demo.com | guest123 |

## Bug Report

A comprehensive bug report with 20 categorized bugs is available in `bug-report.csv`. Bugs are categorized by:
- **Severity**: Critical, High, Medium, Low
- **Priority**: P1, P2, P3, P4
- **Category**: Security, Functional, UI, UX, Accessibility, Code Quality, Layout

## Framework Features

- **Page Object Model (POM)**: Clean separation of page elements and test logic
- **Data-Driven Testing**: External JSON test data for multiple input combinations
- **Cross-Browser**: Chromium, Firefox, and WebKit support
- **Auto-Waiting**: Playwright's built-in auto-waiting (no hard waits)
- **Parallel Execution**: Configurable worker count for faster runs
- **HTML Reports**: Rich HTML test reports with traces
- **Screenshots & Videos**: Auto-captured on failures
- **Headed & Headless**: Configurable execution modes
