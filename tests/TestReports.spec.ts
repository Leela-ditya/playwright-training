import { test, expect } from '@playwright/test';

test.describe('Smoke Testing', () => {
    test('Test 1', async ({ page }) => {
        await page.goto('https://playwright.dev/');
        await expect(page).toHaveTitle("Fast and reliable end-to-end testing for modern web apps | Playwright");
        await expect(page.getByRole('link', { name: 'Get started' })).toBeVisible();
    })
})

test.describe('Regression Testing', () => {
    test('Test 2', async ({ page }) => {
        await page.goto('https://www.youtube.com/');
        await page.getByPlaceholder('Search', { exact: true }).first().click();
        await page.getByPlaceholder('Search').fill('New York Nagaram Tamil Song');
        await page.keyboard.press('Enter');
    });

    test('Test 3', async ({ page }) => {
        await page.goto('https://playwright.dev/');
        await expect(page).toHaveTitle(/Playwright/);
        await page.getByRole('link', { name: 'Get started' }).click();
        await expect(page).toHaveURL('https://playwright.dev/docs/intro');
        await expect(true).toBe(true);

    });

    test('Test 4', async ({ page }) => {
        await page.goto('https://www.youtube.com/');
        await page.getByPlaceholder('Search', { exact: true }).first().click();
        await page.getByPlaceholder('Search').fill('New York Nagaram Tamil Song');
        await page.keyboard.press('Enter');
    });
})