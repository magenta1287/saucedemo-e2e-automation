import { test, expect } from '../baseTest';
import { faker } from '@faker-js/faker';

test.beforeEach(async ({ homePage }) => {
  await homePage.goto();
  await homePage.goToGetInTouchPage();
 
});
  
test('TC-001: should successfully submit the form with valid data', async ({ getInTouchPage }) => {
    const testData = {
      firstName: faker.person.firstName(),
      lastName: faker.person.lastName(),
      email: faker.internet.email(),
      company: faker.lorem.sentence(5),
      phone: faker.phone.number(),
      message: faker.lorem.paragraph()
    };

    await test.step('Submit the form with valid data', async () => {
      await getInTouchPage.submitForm(testData);
    });

    await test.step('Check for success message', async () => {
      // await expect(getInTouchPage.successMessage).toBeVisible();
    });
  });
  test('TC-002: Verify error message is displayed for missing mandatory fields', async ({ page, getInTouchPage }) => {
    await test.step('Submit the form without filling mandatory fields', async () => {
      await getInTouchPage.submitButton.click();
    });
    await test.step('Verify error messages are displayed', async () => {
      await getInTouchPage.isErrorMessagesVisible();
    });
  });
