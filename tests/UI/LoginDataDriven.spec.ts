import { test, expect } from '@playwright/test';
import { HomePage } from '../../pages/HomePage';
import { LoginPage } from '../../pages/LoginPage';
import { TestConfig } from '../../test.config';
import { DataProvider } from '../../utils/dataProvider';
import { MyAccountPage } from '../../pages/MyAccountPage';

// Data Driven Test for Login functionality using JSON data

const jsonPath = "testData/logindata.json";
const jsonTestData = DataProvider.getTestDataFromJson(jsonPath);

for(const data of jsonTestData) {
    
    test(`Login Test with JSON Data: ${data.testName} @datadriven`, async({page})=> {
        const testConfig = new TestConfig();
        await page.goto(testConfig.appUrl);
        const homePage = new HomePage(page);
        homePage.clickMyAccount();
        homePage.clickLogin();
        const loginPage = new LoginPage(page);
        loginPage.login(data.email, data.password);

        if(data.expected.toLowerCase() === "success") {
            const myAccountPage = new MyAccountPage(page);
            const isMyAccountPageExists = await myAccountPage.isMyAccountPageExists();
            expect(isMyAccountPageExists).toBeTruthy();
        }else{
            const errorMessage = await loginPage.getErrorMessage();
            expect(errorMessage).toContain("Warning: No match for E-Mail Address and/or Password.");
        }


    })
}


// Data Driven Test for Login functionality using CSV data

const csvPath = "testData/logindata.csv";
const csvTestData = DataProvider.getTestDataFromCsv(csvPath);

for(const data of csvTestData) {
    
    test(`Login Test with CSV Data: ${data.testName} @datadriven`, async({page})=> {
        const testConfig = new TestConfig();
        await page.goto(testConfig.appUrl);
        const homePage = new HomePage(page);
        homePage.clickMyAccount();
        homePage.clickLogin();
        const loginPage = new LoginPage(page);
        loginPage.login(data.email, data.password);

        if(data.expected.toLowerCase() === "success") {
            const myAccountPage = new MyAccountPage(page);
            const isMyAccountPageExists = await myAccountPage.isMyAccountPageExists();
            expect(isMyAccountPageExists).toBeTruthy();
        }else{
            const errorMessage = await loginPage.getErrorMessage();
            expect(errorMessage).toContain("Warning: No match for E-Mail Address and/or Password.");
        }


    })
}


