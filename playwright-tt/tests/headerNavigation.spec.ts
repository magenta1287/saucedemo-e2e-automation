import { test, expect } from '../baseTest';

test.beforeEach(async ({ homePage }) => {
  await homePage.goto();
 
});

test('TC-001: Verify header links', async ({ page, homePage, aboutUsPage }) => {
  await test.step('Click on the \'About Us\' header link', async () => {
    await homePage.goToAboutUsPage();
  });

  await test.step('Assert: Verify the user is on the About Us page', async () => {
    await aboutUsPage.assertOnAboutUsPage();
  });
});


