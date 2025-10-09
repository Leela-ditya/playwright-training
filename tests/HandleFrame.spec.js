import {test, expect} from '@playwright/test';

test('iframes test', async ({page})=>{
    await page.goto('https://ui.vision/demo/webtest/frames/');

    const allframes = await page.frames().length;
    console.log("Number of iframes on the page:", allframes);

    // Approch 1
    const frame1 = await page.frame({url: 'https://ui.vision/demo/webtest/frames/frame_3.html'});
    await frame1.fill('[name="mytext3"]', 'Hello from frame 3');

    // Approch 2
    const frame2 = await page.frameLocator('frame[src="frame_2.html"]').locator('input[name="mytext2"]');
    await frame2.fill('Hello from frame 2');


})