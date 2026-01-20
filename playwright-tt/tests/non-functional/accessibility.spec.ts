import { test, expect } from '../../baseTest';
import { AxeBuilder } from '@axe-core/playwright';

test.describe('Accessibility Tests', () => {
  test.beforeEach(async ({ homePage }) => {
    await homePage.goto();
  });

  test('Homepage accessibility check', async ({ page }) => {
    await test.step('Run accessibility analysis and verify no critical violations', async () => {
      const results = await new AxeBuilder({ page }).analyze();

      console.log('Accessibility Results:', JSON.stringify(results, null, 2));

      const criticalViolations = results.violations.filter(v => v.impact === 'critical');
      const seriousViolations = results.violations.filter(v => v.impact === 'serious');
      const moderateViolations = results.violations.filter(v => v.impact === 'moderate');

      console.log(`Accessibility Report: ${results.violations.length} total violations`);
      if (criticalViolations.length > 0) {
        console.log('Critical violations:', criticalViolations.length, criticalViolations.map(v => v.id));
      }
      if (seriousViolations.length > 0) {
        console.log('Serious violations:', seriousViolations.length);
      }
      if (moderateViolations.length > 0) {
        console.log('Moderate violations:', moderateViolations.length);
      }

      // For now, only fail on critical violations
      expect(criticalViolations.length).toBe(0);
    });
  });
});