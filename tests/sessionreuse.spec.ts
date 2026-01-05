 import { context } from '@cucumber/cucumber';
import {expect, test} from '@playwright/test'
import path from 'node:path';
test('save the login session', async ({page,context})=>{
    await page.goto('https://the-internet.herokuapp.com/login', {waitUntil: 'load'});
    await page.fill('input#username', 'tomsmith');
    await page.fill('input#password', 'SuperSecretPassword!');
    await page.click('#button[type="input"]>i');
    await context.storageState({path: '/auth.json'});

})

test('moveto the next tab', async ({page, context})=>{
    await page.goto('/windows');
    const [newTab] = await Promise.all([
        await context.waitForEvent('page'),
        await page.click('#button')
    ])
    await newTab.waitForLoadState();
    expect(newTab).toHaveTitle('h1');


})
