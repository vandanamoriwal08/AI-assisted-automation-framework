# ParaBank Playwright QA Report

## Target
- URL: https://parabank.parasoft.com/parabank
- Product type: Public Parasoft demonstration banking application (not a real bank and not a credit-card application).
- Branch: `feature/credit-card-enterprise-qa`

## Framework configuration
- Playwright base URL configured to `https://parabank.parasoft.com/parabank`.
- Page Object Model added at `web/pages/parabank.page.js`.
- Smoke tests added at `web/tests/parabank.smoke.spec.js`.
- Root GitHub Actions workflow added at `.github/workflows/parabank-playwright.yml`.

## Test scenarios
1. Home page and customer login form are visible.
2. About page displays the demo-site disclosure.
3. Registration page exposes required customer fields; the test does not submit registration.
4. Invalid synthetic login displays an authentication error.

## Execution result
- Automated browser execution: **NOT RUN in this session**.
- Reason: the execution environment could not resolve `github.com`, so the repository could not be cloned and npm dependencies/Chromium could not be installed. No GitHub Actions run was returned for the configuration commit at the time of checking.
- Pass count: Not available.
- Fail count: Not available.
- Defects raised: None. No product failure has been reproduced.

## Run locally
From repository root:

```bash
cd credit-card-enterprise-qa
npm install
npx playwright install chromium
npm run test:web
npx playwright show-report
```

## Safety notes
Use synthetic test data only. Do not enter real customer details, account numbers, card numbers, CVV, OTP or passwords. Registration is only checked for field visibility; the test does not create a customer.
