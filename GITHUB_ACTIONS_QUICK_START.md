# GitHub Actions Quick Setup Checklist

Follow these steps to get your tests running on GitHub Actions:

## ✅ Local Setup (Already Done)
- [x] Playwright framework created
- [x] Page objects set up
- [x] Tests written (login, cart, checkout)
- [x] Logger utility added
- [x] Assertions utility added
- [x] `.github/workflows/playwright.yml` created

## 📋 Steps to Complete

### 1. Initialize Git Repository
```bash
cd "C:\Users\2416748\OneDrive - Cognizant\Desktop\SauceDemo Automatiuon"
git init
git config user.name "Your Name"
git config user.email "your.email@cognizant.com"
```

### 2. Create Initial Commit
```bash
git add .
git commit -m "Initial Playwright automation framework"
```

### 3. Create GitHub Repository
- [ ] Go to https://github.com/new
- [ ] Name: `SauceDemo-Automation`
- [ ] Description: "Playwright Automation Framework"
- [ ] Choose: Public (for workflow visibility)
- [ ] Click **Create repository**

### 4. Connect to GitHub
```bash
git remote add origin https://github.com/YOUR_USERNAME/SauceDemo-Automation.git
git branch -M main
git push -u origin main
```

Replace `YOUR_USERNAME` with your GitHub username.

### 5. Verify Workflow Setup
- [ ] Go to https://github.com/YOUR_USERNAME/SauceDemo-Automation
- [ ] Click **Actions** tab
- [ ] See workflow running

### 6. Wait for First Test Run
- [ ] Monitor Actions tab for progress
- [ ] First run may take 5-10 minutes
- [ ] Browsers need to be installed

### 7. Check Test Results
- [ ] Click on completed workflow run
- [ ] See ✅ or ❌ status
- [ ] Download `playwright-report` artifact

### 8. Optional: Add Secrets
- [ ] Go to **Settings** → **Secrets and variables**
- [ ] Add `STAGING_URL` (if using custom URL)
- [ ] Add test credentials if needed

### 9. Optional: Branch Protection
- [ ] Go to **Settings** → **Branches**
- [ ] Create rule for `main`
- [ ] ✅ Require status checks to pass

### 10. Share with Team
- [ ] Share GitHub repo link
- [ ] Developers should clone repo
- [ ] Tests run on every PR automatically

---

## 🚀 After Setup

### Common Commands

```bash
# Pull latest changes
git pull origin main

# Create feature branch
git checkout -b feature/new-test

# Make changes and commit
git add .
git commit -m "Add new test"

# Push to GitHub (triggers workflow)
git push origin feature/new-test

# Create Pull Request on GitHub website
# Select feature/new-test → main
# Workflow runs automatically
```

### Monitor Tests

1. **Push triggers workflow**
   ```bash
   git push origin main
   ```

2. **Go to Actions tab**
   - See workflow running
   - Click to view details

3. **Download Report**
   - Find `playwright-report` artifact
   - Extract and open `index.html`

4. **View Videos** (on failure)
   - Find `test-videos` artifact
   - Download to see what failed

---

## 📊 Workflow Timeline

| Step | Time | Action |
|------|------|--------|
| Push code | 0s | Git push triggers GitHub Actions |
| Setup | 30s | Node.js environment setup |
| Install | 2min | npm ci + Playwright browsers |
| Smoke tests | 3min | Run @smoke tests first |
| Regression | 5min | Run @regression tests |
| Report | 1min | Generate HTML report |
| Upload | 30s | Upload artifacts |
| **Total** | **~12 min** | Complete workflow |

---

## 🎯 What Happens in Workflow

```
Push to GitHub
        ↓
GitHub Actions triggered
        ↓
Install Node.js 18.x and 20.x (parallel)
        ↓
Install dependencies (npm ci)
        ↓
Install Playwright browsers
        ↓
Run smoke tests (@smoke tag)
        ↓
Run regression tests (@regression tag)
        ↓
Generate HTML report
        ↓
Upload artifacts (report + videos)
        ↓
Results in Actions tab
```

---

## ✨ Workflow Features

✅ **Automatic triggers**:
- Push to main/develop
- Pull requests
- Daily schedule (9 AM UTC)

✅ **Multiple environments**:
- Tests run in staging
- Easy to change per environment

✅ **Test organization**:
- Smoke tests run first (fast feedback)
- Regression tests run second

✅ **Multiple Node versions**:
- Tests on Node 18 and 20
- Compatibility verification

✅ **Artifacts**:
- HTML test reports (30 days)
- Test videos on failure (7 days)

✅ **Notifications** (optional):
- PR status badges
- Slack integration possible
- Test results in PR comments

---

## 🔧 Customize Workflow

### Change test tags to run
Edit `.github/workflows/playwright.yml`:

```yaml
# Line 42: Change from @smoke to @regression
run: npx playwright test --grep @regression
```

### Change schedule time
```yaml
# Run at 3 AM UTC every weekday
- cron: '0 3 * * 1-5'
```

### Add Node version
```yaml
node-version: [16.x, 18.x, 20.x]    # Add 16.x
```

### Change artifact retention
```yaml
retention-days: 60    # Change from 30 to 60 days
```

---

## 🐛 Troubleshooting Commands

```bash
# See git remote
git remote -v

# See git log
git log --oneline

# Force push (use carefully!)
git push -f origin main

# See git status
git status

# Revert last commit
git reset --soft HEAD~1
```

---

## 📚 Useful Workflows File

The workflow is located at:
```
.github/workflows/playwright.yml
```

To see workflow runs:
```
https://github.com/YOUR_USERNAME/SauceDemo-Automation/actions
```

---

## ✅ Success Indicators

You've set up correctly when you see:

1. ✅ Repository created on GitHub
2. ✅ Code pushed to main branch
3. ✅ Actions tab shows workflow runs
4. ✅ Tests see green (passing) or red (failed)
5. ✅ Artifacts available for download
6. ✅ Reports show test results
7. ✅ Videos captured on failures

---

## 🎉 You're All Set!

Your Playwright tests will now:
- Run automatically on every push
- Run on every pull request  
- Generate beautiful HTML reports
- Capture videos of failures
- Keep history for 30 days
- Notify you of results

**Next time you push code:**
```bash
git push origin main
# Go to Actions tab
# Watch tests run automatically! 🚀
```

---

**Questions?** Check `GITHUB_ACTIONS_SETUP.md` for detailed guide.
