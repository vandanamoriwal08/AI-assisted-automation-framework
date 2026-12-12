# Credit Card Enterprise QA Automation

Starter framework for credit-card application testing across web and Android.

## Stack
- Web: Playwright + JavaScript
- Mobile: Appium 2 + WebdriverIO
- Test management: Jira (manual defect creation after verified failures)
- CI: GitHub Actions

## Setup
1. Install Node.js 20+.
2. Run `npm install`.
3. Copy `.env.example` to `.env` and configure an approved QA environment.
4. Run `npm run test:web` for web tests.
5. Configure Appium, Android SDK, device/emulator and run `npm run test:mobile`.

## Security
Use synthetic cardholder data only. Store credentials and OTP test hooks in GitHub Actions secrets or an approved vault. Never commit PAN, CVV, OTP, customer data, tokens or production credentials.

## Important
Selectors, URLs, app package/activity and OTP integration are placeholders. Tests must be adapted and executed against an approved non-production environment before results or defects are reported.
