# SauceDemo Playwright Automation Framework

A robust Playwright automation testing framework for the SauceDemo application, following industry best practices with Page Object Model (POM) pattern.

## Project Structure

```
playwright-framework/
├── tests/              # Test specifications
│   ├── login.spec.ts
│   └── example.spec.ts
├── pages/              # Page Object Models
│   ├── BasePage.ts     # Base class with common methods
│   └── LoginPage.ts    # Login page object
├── utils/              # Utility functions and constants
│   ├── constants.ts    # Application constants and test data
│   └── helpers.ts      # Helper functions
├── test-data/          # Test data files
│   └── testdata.json   # JSON test data
└── playwright.config.ts # Playwright configuration
```

## Framework Components

### Pages (Page Object Model)
- **BasePage.ts**: Base class containing common methods used across pages
  - Navigation, element interaction, text retrieval, waiting
- **LoginPage.ts**: Login page specific methods
  - Login credentials input, error message handling

### Utils
- **constants.ts**: Centralized constants and credentials
  - Base URL, valid/invalid credentials, timeouts
- **helpers.ts**: Reusable utility functions
  - Wait, screenshot, scrolling, visibility checks

### Test Data
- **testdata.json**: JSON file containing test fixtures
  - User credentials, product data, expected values

## Setup & Installation

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation Steps

1. Clone/setup the project
2. Install dependencies:
   ```bash
   npm install
   ```

3. Install Playwright browsers:
   ```bash
   npx playwright install
   ```

## Running Tests

### Run all tests
```bash
npm test
```

### Run tests in UI mode (interactive)
```bash
npm run test:ui
```

### Run tests in debug mode
```bash
npm run test:debug
```

### Run tests for specific browser
```bash
npm run test:chromium
npm run test:firefox
npm run test:webkit
```

### View test report
```bash
npm run test:report
```

## Writing Tests

### Example Test Structure

```typescript
import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { VALID_CREDENTIALS } from '../utils/constants';

test.describe('Login Tests', () => {
  let loginPage: LoginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.goto();
  });

  test('Valid login', async ({ page }) => {
    await loginPage.login(VALID_CREDENTIALS.username, VALID_CREDENTIALS.password);
    expect(page.url()).toContain('inventory.html');
  });
});
```

## Best Practices

1. **Use Page Objects**: Always create page objects for reusable components
2. **Centralize Test Data**: Store all test data in `test-data/` folder
3. **Use Constants**: Import constants from `utils/constants.ts`
4. **Descriptive Tests**: Use clear, descriptive test names
5. **Handle Waits**: Properly wait for elements and page loads
6. **Error Handling**: Implement proper error messages and assertions

## Configuration

### playwright.config.ts
- **testDir**: Points to `./tests` directory
- **baseURL**: Set to `https://www.saucedemo.com/`
- **screenshot**: Captures on failure
- **video**: Records on failure
- **trace**: Collects on first retry
- **projects**: Configured for Chromium, Firefox, WebKit

## Key Features

✅ Page Object Model (POM) architecture
✅ Centralized test data management
✅ Reusable helper functions
✅ Multi-browser testing (Chrome, Firefox, Safari)
✅ Screenshot and video on failure
✅ HTML test reports
✅ Trace recording for debugging
✅ Parallel test execution

## Troubleshooting

### Tests not running
- Ensure Playwright browsers are installed: `npx playwright install`
- Check Node.js version compatibility

### Selector issues
- Verify selectors are correct using Dev Tools
- Use `test.only()` to focus on single test for debugging

### Timeout errors
- Increase timeout in `playwright.config.ts`
- Check network/application performance

## Resources

- [Playwright Documentation](https://playwright.dev)
- [SauceDemo](https://www.saucedemo.com)
- [Page Object Model Pattern](https://playwright.dev/docs/pom)
