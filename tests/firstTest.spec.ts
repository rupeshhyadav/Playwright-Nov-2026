import {test,expect} from 'playwright/test';

test('Verify page title',{tag:'@smoke'},async({page})=>{
    await page.goto('https://playwright.dev/');
    await expect(page).toHaveTitle(/Playwright/);
    console.log("Hi")
});