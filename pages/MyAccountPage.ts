import { Page, expect, Locator } from '@playwright/test'
import { LogoutPage } from './LogoutPage';

export class MyAccountPage {

    private readonly page: Page;

    // locators---------------
    private readonly myAccountTxtHeading: Locator;
    private readonly lnkLogout: Locator;

    // constructor---------------
    constructor(page: Page) {
        this.page = page;
        this.myAccountTxtHeading = page.locator("h2:has-text('My Account')");
        this.lnkLogout = page.locator("text='Logout'").nth(0);
    }

    // action methods---------------
    
    async isMyAccountPageExists(): Promise<boolean>{
        try {
            await expect(this.myAccountTxtHeading).toBeVisible({timeout: 5000});
            return true;
        } catch (error) {
            console.log(`Exception occurred while checking if My Account page exists: ${error}`);
            return false;
        }
    }
    
    
    async getMyAccountText():Promise<string> {
        return await this.myAccountTxtHeading.textContent() ?? '';
    }


    async clickLogout(): Promise<LogoutPage> {
        try {
            await this.lnkLogout.click();
            return new LogoutPage(this.page);
        } catch (error) {
            console.log(`Exception occurred while clicking 'Logout': ${error}`);
            throw error;
        }
        
    }


}