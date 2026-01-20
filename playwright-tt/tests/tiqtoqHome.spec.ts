import { test, expect } from '../baseTest';

test.beforeEach(async ({ homePage }) => {
  await homePage.goto();
});

test('TC-001: Verify homepage is loaded correctly', async ({ page }) => {
  await test.step('Verify hero section heading', async () => {
    await expect(page.locator('h1:has-text("Transform Your Business with ")')).toBeVisible();
  });
});