import { Page, expect, Locator } from "@playwright/test";

export class RegistrationPage {

    // page object model for registration page
    private readonly page: Page;

    // locators---------------
    private readonly txtFirstName: Locator;
    private readonly txtLastName: Locator;
    private readonly txtEmail: Locator;
    private readonly txtTelephone: Locator;
    private readonly txtPassword: Locator;
    private readonly txtConfirmPassword: Locator;
    private readonly chkPrivacyPolicy: Locator;
    private readonly btnContinue: Locator;
    private readonly msgConfirmation: Locator;

    // constructor--------------- 
    constructor(page: Page) {
        this.page = page;
        this.txtFirstName = page.locator("input[name='firstname']");
        this.txtLastName = page.locator("input[name='lastname']");
        this.txtEmail = page.locator("input[name='email']");
        this.txtTelephone = page.locator("input[name='telephone']");
        this.txtPassword = page.locator("input[name='password']");
        this.txtConfirmPassword = page.locator("input[name='confirm']");
        this.chkPrivacyPolicy = page.locator("input[type='checkbox'][name='agree']");
        this.btnContinue = page.locator("input[type='submit'][value='Continue']");
        this.msgConfirmation = page.locator("h1:has-text('Your Account Has Been Created!')");
    }

    // action methods---------------

    // Set First Name
    async setFirstName(fName: string): Promise<void> {
        await this.txtFirstName.fill(fName);
    }

    // Set Last Name
    async setLastName(lName: string): Promise<void> {
        await this.txtLastName.fill(lName);
    }

    // Set Email
    async setEmail(email: string): Promise<void> {
        await this.txtEmail.fill(email);
    }

    // Set Telephone
    async setTelephone(telephone: string): Promise<void> {
        await this.txtTelephone.fill(telephone);
    }

    // Set Password
    async setPassword(password: string): Promise<void> {
        await this.txtPassword.fill(password);
    }

    // Set Confirm Password
    async setConfirmPassword(confirmPassword: string): Promise<void> {
        await this.txtConfirmPassword.fill(confirmPassword);
    }

    // Click Privacy Policy checkbox
    async clickPrivacyPolicy(): Promise<void> {
        await this.chkPrivacyPolicy.check();
    }

    // Click Continue button
    async clickContinue(): Promise<void> {
        await this.btnContinue.click();
    }

    // Get Confirmation Message
    async getConfirmationMessage(): Promise<string> {
        return await this.msgConfirmation.textContent() ?? '';
    }

    // complete registration workflow
    async completeRegistration(userData: {
        firstName: string;
        lastName: string;
        email: string;
        telephone: string;
        password: string;
    }): Promise<void> {
        await this.setFirstName(userData.firstName);
        await this.setLastName(userData.lastName);
        await this.setEmail(userData.email);
        await this.setTelephone(userData.telephone);
        await this.setPassword(userData.password);
        await this.setConfirmPassword(userData.password);
        await this.clickPrivacyPolicy();
        await this.clickContinue();
        await expect(this.msgConfirmation).toBeVisible({ timeout: 5000 });
    }

}
