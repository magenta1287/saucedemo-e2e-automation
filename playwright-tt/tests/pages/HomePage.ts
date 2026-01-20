
import { type Page, expect } from '@playwright/test';

export class HomePage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async goto() {
    await this.page.goto('https://tiqtoq.co.uk/');
    await this.page.waitForLoadState('domcontentloaded');
  }

  async goToAboutUsPage(){
    await this.page.getByRole('navigation').getByRole('link', { name: 'About us', exact: true }).click();
  }

  async goToGetInTouchPage(){
    await this.page.locator('a[href="/contact"]').first().click();
  }

  }

  
