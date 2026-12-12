class ApplicationPage {
  constructor(page) { this.page = page; }
  async open() { await this.page.goto('/credit-card/apply'); }
  async fillApplicant(data) {
    await this.page.getByLabel('Full name').fill(data.name);
    await this.page.getByLabel('Email').fill(data.email);
    await this.page.getByLabel('Mobile number').fill(data.mobile);
    await this.page.getByLabel('Monthly income').fill(String(data.monthlyIncome));
  }
  async acceptConsent() { await this.page.getByRole('checkbox', { name: /consent/i }).check(); }
  async submit() { await this.page.getByRole('button', { name: /submit application/i }).click(); }
}
module.exports = { ApplicationPage };
