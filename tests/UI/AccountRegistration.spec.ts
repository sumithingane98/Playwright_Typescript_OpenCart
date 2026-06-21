import { test, expect } from '@playwright/test';
import { HomePage } from '../../pages/HomePage';
import { RegistrationPage } from '../../pages/RegistrationPage';
import { RandomDataUtil } from '../../utils/randomDataGenerator';
import { TestConfig } from '../../test.config';


let homePage: HomePage;
let registrationPage: RegistrationPage;
let testConfig: TestConfig;


test.beforeEach(async ({ page }) => {
    testConfig = new TestConfig();
    await page.goto(testConfig.appUrl);     // Navigate to the application URL
    homePage = new HomePage(page);
    registrationPage = new RegistrationPage(page);
})


test.afterEach(async ({ page }) => {
    await page.waitForTimeout(3000); // Wait for 3 seconds to observe the result
    await page.close();
})

test('User registration test @master @sanity @regression', async ({ page }) => {

    await homePage.clickMyAccount();        // Click on the "My Account" link
    await homePage.clickRegister();         // Click on the "Register" link


    await registrationPage.setFirstName(RandomDataUtil.getFirstName());
    await registrationPage.setLastName(RandomDataUtil.getLastName());
    const email = RandomDataUtil.getEmail();
    await registrationPage.setEmail(email);
    console.log("Generated Email: " + email); // Log the generated email for reference
    await registrationPage.setTelephone(RandomDataUtil.getPhoneNumber());

    const password = RandomDataUtil.getPassword();
    await registrationPage.setPassword(password);
    await registrationPage.setConfirmPassword(password);
    console.log("Generated Password: " + password); // Log the generated password for reference
    await registrationPage.clickPrivacyPolicy();
    await registrationPage.clickContinue();
    const confirmationMessage = await registrationPage.getConfirmationMessage();
    expect(confirmationMessage).toContain('Your Account Has Been Created!');

})