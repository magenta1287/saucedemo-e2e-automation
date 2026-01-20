import { test as base, Page } from '@playwright/test';
import { HomePage } from './tests/pages/HomePage';
import { GetInTouchPage } from './tests/pages/GetInTouchPage';
import { AboutUsPage } from './tests/pages/AboutUsPage';


type Pages = {
  homePage: HomePage;
  getInTouchPage: GetInTouchPage;
  aboutUsPage: AboutUsPage;
  
};

export const test = base.extend<Pages>({
  
  // Initialize Page Objects on demand
  homePage: async ({ page }: { page: Page }, use: (value: HomePage) => Promise<void>) => {
    await use(new HomePage(page));
  },
  getInTouchPage: async ({ page }: { page: Page }, use: (value: GetInTouchPage) => Promise<void>) => {
    await use(new GetInTouchPage(page));
  },

  aboutUsPage: async ({ page }: { page: Page }, use: (value: AboutUsPage) => Promise<void>) => {
    await use(new AboutUsPage(page));
  },

  
});

export { expect } from '@playwright/test';
