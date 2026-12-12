const screen = require('../pages/application.screen');
describe('Credit card application - Android', () => {
  it('submits a valid synthetic application', async () => {
    await screen.enterApplicant({ name: 'Test Applicant', email: 'qa.synthetic@example.test' });
    await screen.submit();
    await expect(screen.reference).toBeDisplayed();
  });
});
