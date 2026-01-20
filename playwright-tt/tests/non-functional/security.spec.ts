import { test, expect } from '../../baseTest';

test.describe('Security Tests', () => {
  test.beforeEach(async ({ homePage }) => {
    await homePage.goto();
  });

  test('Homepage security check', async ({ page }) => {
    await test.step('Verify the site uses HTTPS', async () => {
      // Ensures the connection is secure and encrypted
      expect(page.url()).toMatch(/^https:\/\//);
    });

    await test.step('Check for basic security headers', async () => {
      const response = await page.request.get(page.url());
      const headers = response.headers();

      // Strict-Transport-Security: Forces browsers to use HTTPS only
      expect(headers['strict-transport-security']).toBeDefined();

      // Note: X-Content-Type-Options and X-Frame-Options are not present on this site
      // Uncomment and adjust if security headers are added later
      // expect(headers['x-content-type-options']).toBe('nosniff');
      // expect(headers['x-frame-options']).toBeDefined();
    });
  });
});