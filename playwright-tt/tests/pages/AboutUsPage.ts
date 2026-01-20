import { expect, Locator, Page } from "@playwright/test";

export class AboutUsPage {
  protected page: Page;
  readonly pageTitle: Locator;

  constructor(page: Page) {
    this.page = page;
    this.pageTitle = page.locator('h1');
  }

  async assertOnAboutUsPage(){
     await expect(this.page).toHaveURL(/.*\/about/);
  }
}
