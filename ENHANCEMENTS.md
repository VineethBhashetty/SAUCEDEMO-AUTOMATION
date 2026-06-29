## Framework Enhancements Guide

This document explains the 4 new improvements added to your framework.

---

## 1. Environment Configuration (`utils/environment.ts`)

**Purpose**: Manage different environments (local, staging, prod) with different settings.

**Usage in playwright.config.ts**:
```typescript
import { config } from './utils/environment';

export default defineConfig({
  use: {
    baseURL: config.getBaseUrl(),
    headless: config.isHeadless(),
    slowMo: config.getSlowMo(),
  },
});
```

**How to use**:
1. Create a `.env` file (copy from `.env.example`)
2. Set your environment:
   ```
   ENVIRONMENT=local
   LOCAL_URL=https://www.saucedemo.com/
   STAGING_URL=https://staging.saucedemo.com/
   ```
3. Access in code:
   ```typescript
   import { config } from '../utils/environment';
   
   const url = config.getBaseUrl();
   const timeout = config.getTimeout('medium');
   ```

---

## 2. Custom Assertions (`utils/assertions.ts`)

**Purpose**: Reusable assertion helpers for common test checks.

**Methods available**:
- `assertElementVisible()` - Check element is visible
- `assertElementHidden()` - Check element is hidden
- `assertUrlContains()` - Verify URL text
- `assertElementContainsText()` - Check element text
- `assertPageTitle()` - Verify page title
- `assertElementEnabled()` - Check element is enabled
- `assertElementDisabled()` - Check element is disabled
- `assertElementAttribute()` - Check element attributes
- `assertElementCount()` - Verify count of elements

**Usage**:
```typescript
import { CustomAssertions } from '../utils/assertions';

test('Example test', async ({ page }) => {
  // Verify element is visible with custom message
  await CustomAssertions.assertElementVisible(
    page,
    '[data-test="login-button"]',
    'Login button should be visible'
  );

  // Check element contains text
  await CustomAssertions.assertElementContainsText(
    page,
    '[data-test="title"]',
    'Products'
  );
});
```

See `tests/advanced-features.spec.ts` for examples.

---

## 3. Logger Utility (`utils/logger.ts`)

**Purpose**: Add logging for better debugging and test tracking.

**Log Methods**:
- `logger.info()` - General information
- `logger.debug()` - Debug info (only in local environment)
- `logger.warn()` - Warning messages
- `logger.error()` - Error messages with stack trace
- `logger.step()` - Log numbered steps
- `logger.section()` - Log test section headers
- `logger.testResult()` - Log pass/fail result

**Usage**:
```typescript
import { logger } from '../utils/logger';

test('Example test', async () => {
  logger.section('CHECKOUT FLOW');
  logger.step(1, 'Adding item to cart');
  
  // Your test code here
  
  logger.info('Cart updated successfully');
  logger.step(2, 'Proceeding to checkout');
  
  // More test code
  
  logger.testResult('Checkout Flow', true);
});
```

**Output Example**:
```
[2026-06-26T10:15:30.123Z] [INFO] ==================================================
[2026-06-26T10:15:30.123Z] [INFO] CHECKOUT FLOW
[2026-06-26T10:15:30.123Z] [INFO] ==================================================

[2026-06-26T10:15:30.150Z] [INFO] STEP 1: Adding item to cart
[2026-06-26T10:15:31.200Z] [INFO] Cart updated successfully
[2026-06-26T10:15:31.250Z] [INFO] STEP 2: Proceeding to checkout
```

---

## 4. Test Tags (`@smoke`, `@regression`)

**Purpose**: Run selective tests based on tags (smoke tests, regression tests, etc).

**Tags defined**:
- `@smoke` - Quick smoke tests (critical flows)
- `@regression` - Regression test suite

**Usage in tests**:
```typescript
test.describe('My Tests', { tag: '@smoke' }, () => {
  // All tests in this group tagged @smoke
});

test('Specific test', async () => {
  // Test code
}, { tag: '@regression' });
```

**Running tests by tag**:
```bash
# Run only smoke tests
npx playwright test --grep @smoke

# Run only regression tests
npx playwright test --grep @regression

# Run all tests EXCEPT smoke tests
npx playwright test --grep @smoke --invert

# Run specific file with tags
npx playwright test tests/login.spec.ts --grep @smoke
```

---

## Current Test Tags

| Test File | Test Name | Tags |
|-----------|-----------|------|
| login.spec.ts | Valid login | @smoke |
| login.spec.ts | Invalid credentials | @regression |
| login.spec.ts | Locked user | @regression |
| cart.spec.ts | Add to cart | @regression |
| checkout.spec.ts | Complete checkout | @smoke |
| advanced-features.spec.ts | Custom assertions | @smoke |
| advanced-features.spec.ts | Assertion errors | @regression |

---

## Quick Start Commands

```bash
# Run all tests
npx playwright test

# Run only smoke tests (fastest)
npx playwright test --grep @smoke

# Run regression tests
npx playwright test --grep @regression

# Run with logging (local environment)
DEBUG=true npx playwright test

# Run with specific environment
ENVIRONMENT=staging npx playwright test

# Run specific test file
npx playwright test tests/checkout.spec.ts

# Run in headed mode with slow execution
npx playwright test --headed --grep @smoke
```

---

## Files Updated/Created

✅ Created:
- `utils/environment.ts` - Environment configuration manager
- `utils/assertions.ts` - Custom assertion helpers
- `utils/logger.ts` - Logger utility
- `tests/advanced-features.spec.ts` - Demo of new features
- `.env.example` - Example environment configuration

✅ Updated:
- `tests/login.spec.ts` - Added logger & tags
- `tests/cart.spec.ts` - Added logger & tags
- `tests/checkout.spec.ts` - Added logger & tags

---

## Next Steps

1. **Copy .env**: `cp .env.example .env` and customize for your needs
2. **Try logging**: Run a test and check the console output
3. **Use custom assertions**: Replace `expect()` with `CustomAssertions` methods
4. **Run by tags**: Try `npx playwright test --grep @smoke`

Your framework is now **enterprise-ready** with production-level features! 🎉
