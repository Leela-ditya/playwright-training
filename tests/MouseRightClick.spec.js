import {test, except} from '@playwright/test';

test("Handle Mouse Right Click", async({page})=>{
    await page.goto("http://swisnl.github.io/jQuery-contextMenu/demo.html");

    const rightClick = await page.locator('//span[text()="right click me"]');
    // right click action
    await rightClick.click({button: 'right'});

    await page.waitForTimeout(3000);
})


test('Mouse Actions Test', async ({page}) => {
    await page.goto('https://playwright.dev/');

    // Click on Get Started link using different mouse buttons
    await page.getByRole('link', {name: 'Get started'}).click({button: 'left'});
    // await page.getByRole('link', {name: 'Get started'}).click({button: 'middle'});
    // await page.getByRole('link', {name: 'Get started'}).click({button: 'right'});
    await expect(page).toHaveURL('https://playwright.dev/docs/intro');
    await expect(page.getByRole('heading',{name: 'Introduction'})).toBeVisible();

    await page.waitForTimeout(2000);
    // Mouse hover action - dbClick()
    await page.getByRole('button', {name:'Node.js'}).hover();
    // await page.getByText('Node.js').first().hover();

});