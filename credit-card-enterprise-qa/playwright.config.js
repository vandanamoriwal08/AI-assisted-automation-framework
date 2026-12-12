const { defineConfig } = require('@playwright/test');
module.exports = defineConfig({ testDir: './web/tests', timeout: 30000, retries: 1, reporter: [['list'], ['html', { outputFolder: 'playwright-report', open: 'never' }]], use: { baseURL: process.env.BASE_URL, trace: 'retain-on-failure', screenshot: 'only-on-failure' } });
