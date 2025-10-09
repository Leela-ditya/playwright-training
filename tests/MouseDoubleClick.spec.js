import {test, expect} from '@playwright/test';

test('Mouse Double Click', async({page})=>{
    await page.goto('https://testautomationpractice.blogspot.com/');

    const button = await page.locator("//button[text()='Copy Text']");
    await button.dblclick();

    const copyText = await page.locator('input[id="field2"]');
    await expect(copyText).toHaveValue('Hello World!');

    await page.waitForTimeout(3000);
})