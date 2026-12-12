const { test, expect } = require('@playwright/test');
const { ApplicationPage } = require('../pages/application.page');
const applicant = { name: 'Test Applicant', email: 'qa.synthetic@example.test', mobile: '9000000001', monthlyIncome: 75000 };
test('valid synthetic applicant can submit credit-card application', async ({ page }) => {
  const app = new ApplicationPage(page);
  await app.open();
  await app.fillApplicant(applicant);
  await app.acceptConsent();
  await app.submit();
  await expect(page.getByText(/application reference/i)).toBeVisible();
});
test('mandatory name validation is displayed', async ({ page }) => {
  const app = new ApplicationPage(page);
  await app.open();
  await app.acceptConsent();
  await app.submit();
  await expect(page.getByText(/name is required/i)).toBeVisible();
});
