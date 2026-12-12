class ApplicationScreen {
  get name() { return $('~applicant-name'); }
  get email() { return $('~applicant-email'); }
  get submitButton() { return $('~submit-application'); }
  get reference() { return $('~application-reference'); }
  async enterApplicant(data) { await this.name.setValue(data.name); await this.email.setValue(data.email); }
  async submit() { await this.submitButton.click(); }
}
module.exports = new ApplicationScreen();
