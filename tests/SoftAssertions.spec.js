import {test, expect} from '@playwright/test';

test('Soft Assertions', async ({page}) => {
    await page.goto('https://www.demoblaze.com/index.html');

    // Hard Assertions, if any of these fail, the test will terminate immediately
    await expect(page).toHaveTitle('STORE');
    await expect(page).toHaveURL('https://www.demoblaze.com/index.html');
    await expect(page.locator('.navbar-brand')).toBeVisible();

    // Soft Assertions, these will mark failures but allow the test to continue
    await expect.soft(page).toHaveTitle('STORE123');
    await expect.soft(page).toHaveURL('https://www.demoblaze.com/index.html');
    await expect.soft(page.locator('.navbar-brand')).toBeVisible();
});