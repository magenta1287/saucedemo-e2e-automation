import { type Page, expect } from '@playwright/test';

export class GetInTouchPage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  get formFrame() {
    return this.page.frameLocator('iframe[data-test-id="embedded-form-64b75a77-ff1e-44c2-914c-f5372d524e28"]');
  }

  get firstNameInput() {
    return this.formFrame.locator('input[name="0-1/firstname"]');
  }

  get lastNameInput() {
    return this.formFrame.locator('input[name="0-1/lastname"]');
  }

  get emailInput() {
    return this.formFrame.locator('input[name="0-1/email"]');
  }

  get phoneInput() {
    return this.formFrame.locator('input[name="0-1/phone"]');
  }

  get companyInput() {
    return this.formFrame.locator('input[name="0-1/company"]');
  }

  get messageTextarea() {
    return this.formFrame.locator('textarea[name="0-1/contact_message"]'); // Textarea input
  }

  get errorMessage() {
    return this.formFrame.locator('[data-hsfc-id="ErrorAlert"]');
  }

  get submitButton() {
    return this.formFrame.locator('button[type="submit"]');
  }

  async submitForm(details: { firstName: string; lastName:string; email: string; phone: string; company: string; message: string; }) {
    await this.page.locator('iframe[data-test-id="embedded-form-64b75a77-ff1e-44c2-914c-f5372d524e28"]').scrollIntoViewIfNeeded();
    await this.formFrame.locator('body').waitFor();
    await this.firstNameInput.fill(details.firstName);
    await this.lastNameInput.fill(details.lastName);
    await this.emailInput.fill(details.email);
    // Fill the hidden input using page.evaluate
    await this.page.evaluate((phone) => {
      const input = document.querySelector('input[name="0-1/phone"]') as HTMLInputElement;
      if (input) {
        input.value = phone;
        const event = new Event('input', { bubbles: true });
        input.dispatchEvent(event);
      }
    }, details.phone);
    await this.companyInput.fill(details.company);
    await this.messageTextarea.fill(details.message);
    // await this.submitButton.click();
  }
  
  async submitEmptyForm() {
    await this.page.waitForLoadState('load', { timeout: 30000 });
    await this.submitButton.click();
  }

  async isErrorMessagesVisible() {
    await expect(this.errorMessage.first()).toBeVisible();
    return true;
  }
}