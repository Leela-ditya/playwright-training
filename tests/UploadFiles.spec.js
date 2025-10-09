import {test, expect} from '@playwright/test';

test('Upload Single File', async({page})=>{
    await page.goto('https://testautomationpractice.blogspot.com/');

    const singleFile = await page.locator('#singleFileInput');
    await singleFile.click();
    await singleFile.setInputFiles('tests/Assertions.spec.js-snapshots/Assertions-1-chromium-win32.png');

    await page.waitForTimeout(3000);

});

test.only('Upload Multiple File', async({page})=>{
    await page.goto('https://testautomationpractice.blogspot.com/');

    const multipleFile = await page.locator('#multipleFilesInput');
    await multipleFile.click();
    await multipleFile.setInputFiles(["tests/Assertions.spec.js-snapshots/Assertions-1-chromium-win32.png","tests/Assertions.spec.js-snapshots/Assertions-1-chromium-win32.png"]);

    await page.waitForTimeout(3000);

});