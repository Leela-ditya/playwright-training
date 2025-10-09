import {test, expect} from '@playwright/test';

test('Handle Nested iframes', async({page})=>{
    await page.goto('https://ui.vision/demo/webtest/frames/');
    
    const allFrames = await page.frames();
    console.log(`Total Frames: ${allFrames.length}`);

    const frame3 = await page.frame({url: 'https://ui.vision/demo/webtest/frames/frame_3.html'});
    frame3.locator('input[name="mytext3"]').fill('Raju Bhai');

    // nested frame
    const childFrames = await frame3.childFrames();
    await childFrames[0].locator("div[id='i6']").check();
    await page.waitForTimeout(3000);
    await childFrames[0].locator("div[id='i6']").click();
    childFrames[0].fill('input[aria-label="Other response"]', 'Raju Bhai Nested Frame');

    await page.waitForTimeout(3000);

});