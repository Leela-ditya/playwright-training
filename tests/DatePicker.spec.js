import {test, expect} from '@playwright/test';

test('Handle date picker', async ({page}) => {
    await page.goto('https://testautomationpractice.blogspot.com/');

    // Day Picker 1
    // await page.fill('#datepicker','07/29/2025');

    //date picker is in MM/DD/YYYY format
    const month = "February";
    const date = "13";
    const year = "2025";

    // Day Picker 2
    await page.click('#datepicker'); // Click to open the date picker

    while(true){
        const currentMonth =await page.locator('.ui-datepicker-month').textContent();
        const currentYear =await page.locator('.ui-datepicker-year').textContent();
       
       if(currentMonth == month && currentYear == year){
           break; // Exit the loop if the month and year match
       }

         // Click the next button to navigate to the next month
        //  await page.click('.ui-datepicker-next');
         // Click the prev button to navigate to the previous month
         await page.click('.ui-datepicker-prev');

    }

    // Select the date without loop
    // await page.click(`.ui-datepicker-calendar td a:has-text("${date}")`);

    // await page.click(`//a[@class="ui-state-default"][text()="${date}"]`);

    //using loop selecting date
    const dates = await page.$$('//a[@class="ui-state-default"]');
    for (const currentDate of dates){
        const dateText = await currentDate.textContent();
        if (dateText === currentDate) {
            await currentDate.click(); // Click the date if it matches
            break; // Exit the loop after clicking the date
        }
    }

    await page.waitForTimeout(3000); // Wait for the date to be set
});


test('Date Picker Test', async ({ page }) => {
    await page.goto('https://jqueryui.com/datepicker/');

    const iframe = page.frameLocator('.demo-frame');
    // Hardcoded Date
    //  await iframe.locator('[id="datepicker"]').click();
    //  await iframe.locator('[id="datepicker"]').fill('11/11/2025');

    // Current Date
    //  await iframe.locator('[id="datepicker"]').click();
    //  await iframe.locator('.ui-datepicker-today').click();
    //  await expect(iframe.locator('[id="datepicker"]')).toHaveValue('08/29/2025');

    // Past Date
    // await iframe.locator('[id="datepicker"]').click();
    // await iframe.getByTitle('Prev').click();
    // await iframe.getByText('14').click();

    //Future Date
     await iframe.locator('[id="datepicker"]').click();
     await iframe.getByTitle('Next').click();
     await iframe.getByText('29').click();

    await page.waitForTimeout(3000);
})