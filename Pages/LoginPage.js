import { expect } from "@playwright/test";
import {Logger} from "../Utils/Logger.js"
import { Screenshot } from "../Utils/Screenshot.js";

export class LoginPage
{
    constructor(page)
    {
        this.page=page;
        this.signInLink = page.getByRole('link', { name: 'Sign in' });

        this.email = page.locator('#email');

        this.password = page.locator('#passwd');

        this.loginButton = page.locator('#SubmitLogin');

        this.userName = page.locator("//span[normalize-space()='Ganesh kande']");

    
    }
    async navigate()
    {
        Logger.info("Opening Application");
        await this.page.goto('/');
    }
    async clickOnSignIn()
    {


        Logger.info("Clicking Sign In");
        await this.signInLink.click();
    }
    async login(email,password)
    {
         Logger.info("Entering Email");
         await this.email.fill(email);
         Logger.info("Entering Password");
         await this.password.fill(password);
         Logger.info("Clicking Login Button");
         await this.loginButton.click();
    }
    async verifyLogin()
    {
        await expect(this.page).toHaveTitle('My account - Automation Practice');
        await expect(this.userName).toBeVisible();
         Logger.info("Login Successful");
         await Screenshot.capture(this.page,"Login Succesfully")
    }
    
}