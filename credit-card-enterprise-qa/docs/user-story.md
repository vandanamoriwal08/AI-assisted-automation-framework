# User Story: Credit Card Application

As an eligible customer, I want to submit a credit-card application online and track its acknowledgement so that I can apply without visiting a branch.

## Acceptance criteria
1. Applicant can enter mandatory personal, contact, employment and income details.
2. Mandatory-field and format validations are shown inline.
3. Applicant must provide consent before submission.
4. Duplicate/invalid submissions are safely rejected with a clear message.
5. A successful submission displays an application reference.
6. Sensitive values are masked and never written to logs.
7. Mobile and web flows enforce equivalent business rules.

Test only with synthetic data in an approved non-production environment.