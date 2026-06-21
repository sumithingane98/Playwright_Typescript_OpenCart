import {Page, expect, Locator } from '@playwright/test'
import { HomePage } from './HomePage';

export class LogoutPage {

    private readonly page: Page;

    // locators---------------
    private readonly txtLogoutHeading: Locator;
    private readonly btnContinue: Locator;

    // constructor---------------
    constructor(page: Page) {
        this.page = page;
        this.txtLogoutHeading = page.locator("h1:has-text('Account Logout')");
        this.btnContinue = page.locator("text='Continue'");
    }

    // action methods---------------
    async getLogoutText():Promise<string> {
        return await this.txtLogoutHeading.textContent() ?? '';
    }  
    
    async clickContinue(): Promise<HomePage> {
        try {
            await this.btnContinue.click();
            return new HomePage(this.page);
        } catch (error) {
            console.log(`Exception occurred while clicking 'Continue': ${error}`);
            throw error;
        }
    }    

}