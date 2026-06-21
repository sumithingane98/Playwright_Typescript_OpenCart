import {Page, expect, Locator } from '@playwright/test'

export class LoginPage {

    private readonly page: Page;

    // locators---------------
    private readonly txtEmail: Locator;
    private readonly txtPassword: Locator;
    private readonly btnLogin: Locator;
    private readonly txtErrorMsg: Locator;

    // constructor---------------
    constructor(page: Page) {
        this.page = page;
        this.txtEmail = page.locator("input[name='email']");
        this.txtPassword = page.locator("input[name='password']");
        this.btnLogin = page.locator("input[type='submit']");
        this.txtErrorMsg = page.locator("div.alert.alert-danger.alert-dismissible");
    }

    // action methods---------------
    async setEmail(email: string) {
        try {
            await this.txtEmail.fill(email);
        } catch (error) {
            console.log(`Exception occurred while setting email: ${error}`);
            throw error;
        }
    }

    async setPassword(password: string) {
        try {
            await this.txtPassword.fill(password);
        } catch (error) {
            console.log(`Exception occurred while setting password: ${error}`);
            throw error;
        }
    }

    async clickLogin() {
        try {
            await this.btnLogin.click();
        } catch (error) {
            console.log(`Exception occurred while clicking 'Login': ${error}`);
            throw error;
        }
    }

    // Combined method to perform login
    async login(email: string, password: string){
        await this.setEmail(email);
        await this.setPassword(password);
        await this.clickLogin();
    }

    async getErrorMessage(): Promise<null | string> {
        return(await this.txtErrorMsg.textContent()) ?? null;
    }    
    

}