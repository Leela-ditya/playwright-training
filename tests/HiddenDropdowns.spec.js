import {test, expect} from '@playwright/test';

test('HiddenDropdowns', async ({page}) => {
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

    await page.locator("[name='username']").fill("Admin");
    await page.locator("[placeholder='Password']").fill('admin123');
    await page.click("button[type='submit']");

    // It's pending for the dashboard to load and I am not getting the element

    await page.waitForTimeout(2000);
});