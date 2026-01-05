import { test, expect} from '@playwright/test'
import { LoginPage } from '../pages/loginPage';

test('save login storage', async ({page, context})=>{
  const loginPage = new LoginPage(page);
  await page.goto('https://the-internet.herokuapp.com/login');
  await loginPage.enterCredentials('tomsmith', 'SuperSecretPassword!');
  await page.locator('button[type="submit"]>i').click();
  await expect(page.locator('#flash-messages>div')).toContainText(
    'You logged into a secure area!'
  );
  await page.context().storageState({
    path: 'auth.json'
  });

});
