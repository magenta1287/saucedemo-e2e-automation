import { test, expect } from '../../baseTest';

test.describe('Visual Tests', () => {
  test.beforeEach(async ({ homePage }) => {
    await homePage.goto();
  });

  test('Homepage visual test', async ({ page }) => {
    await test.step('Wait for page to fully load and take screenshot', async () => {
      // Ensure all network requests are complete before taking screenshot
      await page.waitForLoadState('networkidle');
      // Additional options to reduce flakiness:
      // - animations: 'disabled' waits for animations to complete
      // - caret: 'hide' hides the text caret
      // Using threshold and maxDiffPixels to allow some differences
      await expect(page).toHaveScreenshot('homepage.png', {
        threshold: 0.5,
        maxDiffPixels: 1000,
        animations: 'disabled',
        caret: 'hide'
      });
    });
  });
});