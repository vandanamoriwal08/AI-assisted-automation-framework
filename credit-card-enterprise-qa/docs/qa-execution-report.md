# QA Framework Execution Report

Target: ParaBank public demonstration website (`https://parabank.parasoft.com/parabank`). ParaBank is a Parasoft demo banking application, not a real bank or a credit-card application.

Playwright smoke scenarios configured:
- Home page and login form availability.
- About page demo-site disclosure.
- Customer registration form field availability (no registration submitted).
- Invalid-login error handling using synthetic invalid credentials.

Execution status: Pending execution. No pass/fail results or product defects are claimed until tests run and evidence is reviewed.

Run from `credit-card-enterprise-qa/`:
`npm install`
`npx playwright install chromium`
`npm run test:web`
`npx playwright show-report`

Use synthetic data only. Do not enter real personal, banking or cardholder information.
