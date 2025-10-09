import {test, expect} from "@playwright/test";

test("Checkbox Test", async ({page}) => {
    await page.goto('https://testautomationpractice.blogspot.com/');

    // Checkbox
    await page.locator("//input[@type='checkbox' and @id='sunday']").check(); // Sunday checkbox
    // await page.check("//input[@type='checkbox' and @id='sunday']"); // Another way to check the checkbox
    await expect(await page.locator("//input[@type='checkbox' and @id='sunday']")).toBeChecked();
    await expect(await page.locator("//input[@type='checkbox' and @id='sunday']").isChecked()).toBeTruthy();

    // Multiple checkboxes //input[starts-with(@class,'form-check') and @type='checkbox']
    const checkboxesLocator = ["//input[@type='checkbox' and @id='sunday']",
        "//input[@type='checkbox' and @id='monday']",
        "//input[@type='checkbox' and @id='tuesday']",
        "//input[@type='checkbox' and @id='friday']",
         ]

    for(const checkbox of checkboxesLocator){
        await page.locator(checkbox).check(); // Check all given xpath checkboxes
    }

    await page.waitForTimeout(5000);

    for(const checkboxes of checkboxesLocator){
        if(await page.locator(checkboxes).isChecked()){
            await page.locator(checkboxes).uncheck(); // Uncheck all given xpath checkboxes
        }
    }

    await page.waitForTimeout(5000);
});