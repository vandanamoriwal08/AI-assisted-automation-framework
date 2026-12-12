# Framework Architecture & Controls

- Web layer: Playwright tests use Page Object Model and environment-based base URL.
- Mobile layer: Appium 2 with WebdriverIO and Android UiAutomator2.
- Test data: synthetic fixtures only; never use production cardholder records.
- CI: GitHub Actions web workflow; Android workflow requires an approved self-hosted runner with Android SDK/emulator and Appium.
- Secrets: store QA credentials, URLs and OTP test hooks in GitHub Actions secrets or enterprise vault; do not commit secrets.
- Reporting: Playwright HTML report and CI logs; attach trace/screenshots only after reviewing for sensitive data.
- Jira: create defects only from reproducible failures with environment, build, steps, expected/actual results and sanitized evidence.

## Integration prerequisites
Confirm approved QA URL, accessible selectors/test IDs, API contracts, Android APK, package/activity, test account provisioning and OTP test strategy. Network allowlisting, TLS trust and runner access must be approved by enterprise security. No production card data or real OTP/CVV/PAN should be used.

## Known starter limitations
Selectors and route paths are illustrative placeholders. Appium accessibility IDs must match the actual app. API automation, accessibility, visual testing and Jira auto-defect integration are future extensions, not implemented in this starter.