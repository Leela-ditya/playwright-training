import {test,expect, chromium} from '@playwright/test';

test('BrowserContext', async()=>{
    const browser = await chromium.launch();
    const context = await browser.newContext();

    const page1 = await context.newPage();
    const page2 = await context.newPage();

    const allPages = context.pages();
    console.log('No.of.Pages:', allPages.length);

    await page1.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
    await expect(page1).toHaveTitle('OrangeHRM');

    await page2.goto('https://www.orangehrm.com/');
    await expect(page2).toHaveTitle('Human Resources Management Software | OrangeHRM HR Software ');

    await browser.close();
})

test.only('Handling Multiple Tabs/Windows', async()=>{
    const browser = await chromium.launch();
    const context = await browser.newContext();

    const page1 = await context.newPage();
    await page1.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
    await expect(page1).toHaveTitle('OrangeHRM');

    const pagePromise = context.waitForEvent('page');
    await page1.locator('//a[normalize-space()="OrangeHRM, Inc"]').click();

    const newPage = await pagePromise;
    await expect(newPage).toHaveTitle("Human Resources Management Software | OrangeHRM HR Software ")

    await page1.waitForTimeout(3000);
    await newPage.waitForTimeout(3000);
    
    await browser.close();
})


test('Browser Context Test', async ({page, browser}) => { 
    await page.goto('https://playwright.dev/');
    await expect(page).toHaveTitle(/Playwright/);
    await page.getByRole('link', {name: 'Get started'}).click();
    await expect(page).toHaveURL('https://playwright.dev/docs/intro');

    // Create a new browser context and page
    const newContext = await browser.newContext();
    const newPage = await newContext.newPage();
    await newPage.goto('https://chatgpt.com/');
    await expect(newPage).toHaveURL("https://chatgpt.com/");

    const newTab = await newContext.newPage();
    await newTab.goto('https://google.com/');
    await expect(newTab).toHaveURL("https://www.google.com/");

    await newContext.close();
});