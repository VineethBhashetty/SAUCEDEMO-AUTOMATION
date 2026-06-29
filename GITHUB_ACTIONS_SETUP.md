# GitHub Actions Setup Guide

## Overview

This guide explains how to set up and configure GitHub Actions to automatically run your Playwright tests on GitHub.

---

## Step 1: Initialize Git Repository

If you haven't already initialized Git:

```bash
cd "SauceDemo Automatiuon"
git init
```

---

## Step 2: Create GitHub Repository

1. Go to [GitHub.com](https://github.com) and sign in
2. Click **+** icon → **New repository**
3. Name it: `SauceDemo-Automation`
4. Add description: "Playwright Automation Framework for SauceDemo"
5. Click **Create repository**

---

## Step 3: Connect Local Repository to GitHub

```bash
# Add remote repository
git remote add origin https://github.com/YOUR_USERNAME/SauceDemo-Automation.git

# Rename branch to main (if on master)
git branch -M main

# Add all files
git add .

# Commit changes
git commit -m "Initial Playwright framework setup"

# Push to GitHub
git push -u origin main
```

---

## Step 4: Understand the Workflow

The workflow file is already created at: `.github/workflows/playwright.yml`

**What it does**:

1. **Triggers** on:
   - Push to `main` or `develop` branches
   - Pull requests to `main` or `develop` branches
   - Daily at 9 AM UTC (scheduled)

2. **Runs tests** on:
   - Node.js 18.x and 20.x (matrix strategy)
   - Ubuntu latest

3. **Test execution**:
   - Smoke tests first (critical flows)
   - Regression tests second
   - Tests run in `staging` environment

4. **Outputs**:
   - HTML test report (30 days retention)
   - Test videos on failure (7 days retention)
   - Test results published to PR

---

## Step 5: Create Environment Variables (Optional)

To use different environments in GitHub Actions:

1. Go to repository **Settings** → **Secrets and variables** → **Actions**
2. Click **New repository secret**
3. Add secrets:

```
STAGING_URL = https://staging-saucedemo.com/
PROD_URL = https://www.saucedemo.com/
TEST_USERNAME = standard_user
TEST_PASSWORD = secret_sauce
```

4. Use in workflow:
```yaml
env:
  STAGING_URL: ${{ secrets.STAGING_URL }}
```

---

## Step 6: Monitor Test Execution

### View Test Results

1. Go to repository → **Actions** tab
2. Click on workflow run name
3. See:
   - ✅ Green = All tests passed
   - ❌ Red = Tests failed
   - ⏭️ Yellow = Tests running

### Download Test Report

1. Click on failed/completed run
2. Scroll to **Artifacts**
3. Download `playwright-report-*.zip`
4. Extract and open `index.html` in browser

### View Pull Request Status

1. Create a PR to `main` branch
2. Tests run automatically
3. See status badges below PR description
4. Download report from run details

---

## Step 7: Common GitHub Actions Commands

### Run workflow manually

```bash
# Trigger workflow manually
git push origin main
```

### View workflow logs

```bash
# SSH to runner and debug (not recommended)
# Better: Add debug steps in workflow file
```

### Cancel running workflow

Go to Actions tab → Click running workflow → **Cancel workflow**

---

## Step 8: Workflow File Breakdown

```yaml
on:
  push:
    branches: [ main, develop ]      # Trigger on push
  pull_request:
    branches: [ main, develop ]      # Trigger on PR
  schedule:
    - cron: '0 9 * * *'             # Daily at 9 AM UTC
```

```yaml
strategy:
  matrix:
    node-version: [18.x, 20.x]      # Test on multiple Node versions
```

```yaml
- name: Run smoke tests
  run: npx playwright test --grep @smoke   # Run only smoke tests
  env:
    ENVIRONMENT: staging             # Use staging environment
```

---

## Step 9: Best Practices

### 1. Branch Protection Rules

1. Go to **Settings** → **Branches**
2. Add rule for `main` branch:
   - ✅ Require status checks to pass
   - ✅ Dismiss stale reviews
   - ✅ Require branches to be up to date

### 2. PR Checks

- Tests run automatically on every PR
- PR can't be merged if tests fail
- Reviewers see test status before approving

### 3. Scheduled Runs

Tests run daily at 9 AM to catch issues:
```yaml
schedule:
  - cron: '0 9 * * *'    # Every day at 9 AM UTC
```

Change time zone:
- Monday-Friday at 8 AM: `0 8 * * 1-5`
- Every 2 hours: `0 */2 * * *`

---

## Step 10: Troubleshooting

### Issue: Tests failing on GitHub but passing locally

**Solution**: 
- Add `slowMo` to playwright.config.ts for GitHub
- Check network issues on CI
- Use `DEBUG=pw:api` for verbose logs

```yaml
- name: Run tests with debug
  run: npx playwright test
  env:
    DEBUG: 'pw:api'
```

### Issue: Cache not working

```yaml
- uses: actions/setup-node@v4
  with:
    node-version: '20'
    cache: 'npm'    # Enable npm cache
```

### Issue: Playwright browsers not installed

```yaml
- name: Install Playwright with dependencies
  run: npx playwright install --with-deps
```

---

## Step 11: View Test Report Online

After tests complete:

1. Go to Actions → Latest run
2. Download `playwright-report-*.zip`
3. Extract locally
4. Open `playwright-report/index.html` in browser

Or use **GitHub Pages** to host reports:

```yaml
- name: Deploy report to GitHub Pages
  if: always()
  uses: peaceiris/actions-gh-pages@v3
  with:
    github_token: ${{ secrets.GITHUB_TOKEN }}
    publish_dir: ./playwright-report
```

---

## Step 12: Useful GitHub Actions

### Send Slack notification on failure

```yaml
- name: Notify Slack on failure
  if: failure()
  uses: slackapi/slack-github-action@v1
  with:
    webhook-url: ${{ secrets.SLACK_WEBHOOK }}
    payload: |
      {
        "text": "Playwright tests failed on ${{ github.ref }}"
      }
```

### Post summary to PR

```yaml
- name: Add PR comment
  uses: actions/github-script@v7
  with:
    script: |
      github.rest.issues.createComment({
        issue_number: context.issue.number,
        owner: context.repo.owner,
        repo: context.repo.repo,
        body: '✅ All tests passed!'
      })
```

---

## Quick Reference

| Task | Command |
|------|---------|
| Push to trigger workflow | `git push origin main` |
| Create PR to trigger | Create PR on GitHub |
| View results | Go to Actions tab |
| Download report | Click Artifacts in run |
| Check if tests pass | PR status badges |
| View logs | Click on failed step |

---

## Current Workflow Features

✅ Runs on push to main/develop
✅ Runs on pull requests
✅ Scheduled daily runs
✅ Multiple Node.js versions
✅ Smoke + Regression test separation
✅ Test report generation
✅ Video capture on failure
✅ Staging environment setup
✅ Artifact retention policies

---

## Next Steps

1. ✅ Commit and push to GitHub: `git push origin main`
2. ✅ Go to Actions tab to monitor
3. ✅ Download test report after completion
4. ✅ Set up branch protection rules
5. ✅ Share workflow with team

Your GitHub Actions setup is complete! 🚀
