import {test, expect} from '@playwright/test';

test('AutoSuggestDropdown', async ({page}) => {
    await page.goto('https://www.redbus.in/'); // Make My Trip Webiste Use

    await page.waitForTimeout(5000);

    await page.locator('.srcDest___616d40').fill('Chennai');
    await page.waitForSelector("//div[contains(@class,'label___cef6ea')]/following-sibling::div[contains(@class,'srcDest___616d40')]");

    const fromCityOptions = await page.$$("//div[contains(@class,'label___cef6ea')]/following-sibling::div[contains(@class,'srcDest___616d40')]");

    for(let option of fromCityOptions) {
        const value = await option.textContent();
        // console.log(value);
        if(value.includes('Chennai')){
            await option.click();
            break;
        }
    }
});