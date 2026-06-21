import { test, expect } from '@playwright/test';
import { TestConfig } from '../../test.config';
import { HomePage } from '../../pages/HomePage';
import { LoginPage } from '../../pages/LoginPage';
import { MyAccountPage } from '../../pages/MyAccountPage';
import { LogoutPage } from '../../pages/LogoutPage';

let testConfig: TestConfig;
let homePage: HomePage;
let loginPage: LoginPage;
let myAccountPage: MyAccountPage;
let logoutPage: LogoutPage;

test.beforeEach(async({page}) => {

    testConfig = new TestConfig();
    // 1. Navivigate to the application URL
    await page.goto(testConfig.appUrl);
    homePage = new HomePage(page);
    loginPage = new LoginPage(page);
    myAccountPage = new MyAccountPage(page);
    // logoutPage = new LogoutPage(page);

})


test.afterEach(async({page})=> {

    await page.waitForTimeout(3000);
    await page.close();

})


test('User can logout from pplication @master @regression',async () => {

    // 2. Go to Login page from Home page
    await homePage.clickMyAccount();
    await homePage.clickLogin();

    //3. Login with Valid credentials
    await loginPage.login(testConfig.email, testConfig.password);

    // 4. Verify My Account page
    const isExists = await myAccountPage.isMyAccountPageExists();
    expect(isExists).toBeTruthy();

    // 5. Click on Logout link
    await homePage.clickMyAccount();
    logoutPage = await myAccountPage.clickLogout();
    
    const logoutText = await logoutPage.getLogoutText();
    expect(logoutText).toContain('Account Logout');
    await logoutPage.clickContinue();
    const isHmPageExists = await homePage.isHomePageExists();
    expect(isHmPageExists).toBe(true);
    
})



