import { test, expect } from "@playwright/test";
import { HomePage } from "../../pages/HomePage";
import { TestConfig } from "../../test.config";
import { SearchResultPage } from "../../pages/SearchResultPage";


let testConfig: TestConfig;
let homePage: HomePage;
let searchResultPage: SearchResultPage;



test.beforeEach(async({page}) => {
    testConfig = new TestConfig();
    await page.goto(testConfig.appUrl); // Navigate to the application URL
    homePage = new HomePage(page);
    searchResultPage = new SearchResultPage(page);
})

test.afterEach(async({page}) => {
    await page.waitForTimeout(3000);    
    await page.close();

})

test('User search product', async({page}) => {

    // 2. Enter product name and search
    await homePage.enterProductName(testConfig.productName);
    await homePage.clickSearch();

    // 3. verify product is displayed
    const isSearchPage = await searchResultPage.isSearchResultPageExists();
    expect(isSearchPage).toBeTruthy();

    const isProduct = await searchResultPage.isProductExist(testConfig.productName);
    expect(isProduct).toBeTruthy();

    await searchResultPage.selectProduct(testConfig.productName);



})