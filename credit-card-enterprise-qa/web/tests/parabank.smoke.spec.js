const { test, expect } = require('@playwright/test');
const { ParaBankPage } = require('../pages/parabank.page');

test.describe('ParaBank public demo - smoke tests', () => {
  test('home page loads and displays customer login', async ({ page }) => {
    const app = new ParaBankPage(page);
    await app.openHome();
    await expect(page).toHaveTitle(/ParaBank/i);
    await expect(page.locator('#loginPanel')).toBeVisible();
    await expect(page.locator('#loginPanel input[name="username"]')).toBeVisible();
    await expect(page.locator('#loginPanel input[name="password"]')).toBeVisible();
  });
  test('about page identifies ParaBank as a demo website', async ({ page }) => {
    const app = new ParaBankPage(page);
    await app.openAbout();
    await expect(page.getByRole('heading', { name: /ParaSoft Demo Website/i })).toBeVisible();
    await expect(page.getByText(/ParaBank is not a real bank/i)).toBeVisible();
  });
  test('registration page exposes required customer fields', async ({ page }) => {
    const app = new ParaBankPage(page);
    await app.openHome();
    await app.openRegister();
    await expect(page.locator('input[name="customer.firstName"]')).toBeVisible();
    await expect(page.locator('input[name="customer.lastName"]')).toBeVisible();
    await expect(page.locator('input[name="customer.address.street"]')).toBeVisible();
    await expect(page.locator('input[name="customer.address.city"]')).toBeVisible();
    await expect(page.locator('input[name="customer.phoneNumber"]')).toBeVisible();
    await expect(page.locator('input[name="customer.ssn"]')).toBeVisible();
  });
  test('invalid login displays an authentication error', async ({ page }) => {
    const app = new ParaBankPage(page);
    await app.openHome();
    await app.login('qa_invalid_user_2026', 'Invalid-Password-Only');
    await expect(page.locator('#rightPanel')).toContainText(/could not be verified|error/i);
  });
});
