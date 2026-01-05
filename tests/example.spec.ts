import { test, expect} from '@playwright/test';
import { LoginPage } from '../pages/loginPage';

test('login test', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await page.goto('/practice-test-login/');
  await loginPage.enterCredentials('hskjs', 'password');
});

test('test the api response', async({page})=>{
  const loginPage = new LoginPage(page);
  await page.goto('/practice-test-login/');
  await loginPage.enterCredentials('hsjs','password');
  await Promise.all([
  await page.waitForResponse(response =>
    response.url().includes('logged-in-successfully')),
    await page.click('button#submit')
  ]);

} )

test('check the new tab', async ({page, context})=>{
  await page.goto('https://demoqa.com/browser-windows');
  expect(page).toHaveTitle('DEMOQA');
  expect(page).toHaveURL('https://demoqa.com/browser-windows');
  //await page.locator('button#tabButton').click();
  const[ newTab ]= await Promise.all([
    context.waitForEvent('page'),
    await page.locator('button#windowButton').click()
    
  ])
  await newTab.waitForLoadState();

  await expect(newTab).toHaveURL('https://demoqa.com/sample');


})

test('resue the login', async({page})=>{
  await page.goto('https://the-internet.herokuapp.com/secure');
  await page.waitForSelector('#flash-messages>div', {state: 'visible'});
  expect(await page.textContent('#flash-messages>div')).toContain('You logged into a secure area!');

})

test('check the get Api response', async({page})=>{
  const response = await page.request.get('https://jsonplaceholder.typicode.com/posts/1');
  const body = await response.json();
  console.log("the value of id is"+body.id);
  expect(response.status()).toBe(200);
})

test('check the post Api response', async({page})=>{
  const response = await page.request.post('https://jsonplaceholder.typicode.com/posts', {
      data: {
        title: 'foo',
        body: 'bar',
        userId: 1
      }
    });
  const body = await response.json();
  console.log("the value of id is"+JSON.stringify(body));
  expect(response.status()).toBe(201);
})

