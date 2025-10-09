import {test, expect} from '@playwright/test';

test('Keyboard Actions', async({page})=>{
    await page.goto('https://gotranscript.com/text-compare');

    await page.locator('textarea[name="text1"]').fill('Hello, Welcome to Our Website !!');

    // Select All text - Control+A
    await page.keyboard.press('Control+A');

    // Copy All text - Control+C
    await page.keyboard.press('Control+C');

    // Tab
    await page.keyboard.down('Tab');
    await page.keyboard.up('Tab');

    // Paste All text - Control+P
    await page.keyboard.press('Control+V');

    await page.waitForTimeout(3000);

})

test('Keyboard Actions Test', async ({page}) => {
    await page.goto('https://www.google.com/');

    // await page.getByLabel('Search', {exact: true}).click();
    // await page.getByLabel('Search', {exact: true}).fill('Playwright Documentation');
    // await page.getByLabel('Search', {exact: true}).press('Enter');

    // Selecting & Deleting text using keyboard actions
    // await page.getByLabel('Search', {exact: true}).first().click();
    // await page.keyboard.press('Control+A');
    // await page.keyboard.press('Delete');
    
    // Press Tab and Enter
    await page.getByLabel('Search', {exact: true}).first().click();
    await page.keyboard.press('Tab');
    await page.keyboard.press('Enter');
    await page.waitForTimeout(3000);
});