import {test, expect} from '@playwright/test';

test('Visual Comparison', async ({page})=>{
    await page.goto('https://github.com/login');

    const element = page.locator('form > .position-relative').first();
    // const inputElt = page.locator('#login_field');
    // await inputElt.fill('automationQA');
    await expect(element).toHaveScreenshot('GitHubPasswordField.png');

    // await expect(element).toHaveScreenshot('GitHubHomePage.png');
});