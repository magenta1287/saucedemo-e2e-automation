import { test, expect } from '../../baseTest';

test.describe('Performance Tests', () => {
  test.beforeEach(async ({ homePage }) => {
    await homePage.goto();
  });

  test('Homepage performance check', async ({ page }) => {
    await test.step('Measure page load time', async () => {
      // Record start time
      const startTime = Date.now();

      // Navigate and wait for load
      await page.goto('');
      await page.waitForLoadState('networkidle');

      // Calculate load time
      const loadTime = Date.now() - startTime;

      // Assert load time is under 3 seconds
      expect(loadTime).toBeLessThan(3000);
      console.log(`Page load time: ${loadTime}ms`);
    });
  });
});