import {test, expect} from '@playwright/test'
import { LoginPage } from '../src/pages/LoginPage'

test ('Login test', async({page}) =>{

const loginPage= new LoginPage(page);

await loginPage.navigateToLoginPage();

await loginPage.login("standard_user", "secret_sauce");

// await loginPage.loginButton.click();

await expect (page).toHaveURL('https://www.saucedemo.com/inventory.html');
// await expect (page).toHaveTitle('Swag Labs');

})