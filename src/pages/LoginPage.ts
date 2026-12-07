import {Page, Locator} from "@playwright/test"

export class LoginPage{
    readonly page: Page;
    readonly usernameInput: Locator;
    readonly passwordInput: Locator;
    readonly loginButton: Locator;

    // these locator does not gets initialize automatic to initialize we use constructor
    
    constructor (page: Page) {
        this.page = page;
        this.usernameInput = page.getByLabel("Username");
        this.passwordInput = page.getByLabel("Password");
        this.loginButton = page.getByRole("button", {name: 'Login'});

    // We add page locators and page action only
    
    }

    async navigateToLoginPage (){
        await this.page.goto('https://www.saucedemo.com/');
    }
    
    async login (username:string, password:string){
        await this.usernameInput.fill(username);
        await this.passwordInput.fill(password);
        await this.loginButton.click();
    }

}