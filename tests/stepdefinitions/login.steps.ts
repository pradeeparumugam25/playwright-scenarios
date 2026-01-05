import {Given, When, Then} from '@cucumber/cucumber';
//import { LoginPage } from '../../pages/loginPage.ts';
import { expect } from '@playwright/test';
import { CustomWorld } from '../support/world';
import { LoginPage } from '../../pages/loginPage';

Given('navigate to login url', async function(this: CustomWorld){
    console.log("Into url navigation");
    await this.page.goto('https://the-internet.herokuapp.com/login', { waitUntil: 'load' });

});

When('enter user credentials', async function(this: CustomWorld){
    // const loginpage = new LoginPage();
    // await loginpage.enterCredentials('tomsmith', 'SuperSecretPassword!');
    await this.page.locator('button[type="submit"]>i').click();
      
})

Then('check the login success message', async function(this: CustomWorld){
    await this.page.waitForSelector('#flash-messages>div');
    await expect(this.page.locator('#flash-messages>div')).toContainText(
        'You logged into a secure area!'
      );
})