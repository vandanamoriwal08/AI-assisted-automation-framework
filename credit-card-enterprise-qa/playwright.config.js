const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
  testDir: './web/tests',
  testMatch: '**/parabank.smoke.spec.js',
  timeout: 45000,
  expect: { timeout: 10000 },
  retries: 1,
  reporter: [['list'], ['html', { outputFolder: 'playwright-report', open: 'never' }]],
  use: {
    baseURL: process.env.BASE_URL || 'https://parabank.parasoft.com/parabank',
    headless: true,
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure'
  }
});
