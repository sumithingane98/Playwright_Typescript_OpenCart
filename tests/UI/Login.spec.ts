import { test, expect } from "@playwright/test";
import { HomePage } from "../../pages/HomePage";
import { TestConfig } from "../../test.config";
import { LoginPage } from "../../pages/LoginPage";
import { MyAccountPage } from "../../pages/MyAccountPage";
import { LogoutPage } from "../../pages/LogoutPage";

let testConfig: TestConfig;
let homePage: HomePage;
let loginPage: LoginPage;
let myAccountPage: MyAccountPage;
let logoutPage: LogoutPage;



test.beforeEach(async({page}) => {
    testConfig = new TestConfig();
    await page.goto(testConfig.appUrl); // Navigate to the application URL
    homePage = new HomePage(page);
    loginPage = new LoginPage(page);
    myAccountPage = new MyAccountPage(page);
    logoutPage = new LogoutPage(page);
})

test.afterEach(async({page}) => {
    await page.waitForTimeout(3000);    
    await page.close();

})

test('User can login to the application @master @sanity @regression', async() => {
    
    await homePage.clickMyAccount();
    await homePage.clickLogin();
    
    await loginPage.setEmail(testConfig.email);
    await loginPage.setPassword(testConfig.password);
    await loginPage.clickLogin();

    const myAccountText = await myAccountPage.getMyAccountText();
    expect(myAccountText).toContain('My Account');
    console.log(`Login successful, My Account text: ${myAccountText}`);

    // or

    const isMyAccountPageExists = await myAccountPage.isMyAccountPageExists();
    expect(isMyAccountPageExists).toBe(true);

    // await homePage.clickMyAccount();

    // await myAccountPage.clickLogout();
    // const logoutText = await logoutPage.getLogoutText();
    // expect(logoutText).toContain('Account Logout');
    // console.log(`Logout successful, Logout text: ${logoutText}`);

    // await logoutPage.clickContinue();
    
})