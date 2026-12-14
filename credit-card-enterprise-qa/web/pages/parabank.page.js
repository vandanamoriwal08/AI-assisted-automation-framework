class ParaBankPage {
  constructor(page) { this.page = page; }
  async openHome() { await this.page.goto('/index.htm'); }
  async openAbout() { await this.page.goto('/about.htm'); }
  async openRegister() { await this.page.getByRole('link', { name: 'Register' }).click(); }
  async login(username, password) {
    await this.page.locator('#loginPanel input[name="username"]').fill(username);
    await this.page.locator('#loginPanel input[name="password"]').fill(password);
    await this.page.locator('#loginPanel input[type="submit"]').click();
  }
}
module.exports = { ParaBankPage };
