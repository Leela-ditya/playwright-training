import {test, expect} from '@playwright/test';

test('Bootstrap Dropdown Test', async ({page}) => {
    await page.goto('');
    // https://www.jqueryscript.net/demo/Drop-Down-Combo-Tree/

    await page.locator('.mutliselect').click(); // click on the dropdown

    // 1
    const options = await page.locator('ul>li label input')
    await expect(options).toHaveCount(11);

    // 2
    const options1 = await page.$$('ul>li label input')
    await expect(options1.length).toBe(11);

    //3 select options from the dropdown
    const options2 = await page.$$('ul>li label')
    for(let option of options2){
        const value = await option.textContent();
        // console.log('Value is', value);

        if(value.includes('Javascript') || value.includes('Selenium')){
            await option.click(); // click on the option
        }
    }

});