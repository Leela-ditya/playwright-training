import {test, expect} from '@playwright/test';

test('Drag and Drop', async({page})=> {
    await page.goto('http://www.dhtmlgoodies.com/scripts/drag-drop-custom/demo-drag-drop-3.html');

    const stockholm = await page.locator('#box2');
    const spain = await page.locator('#box107');

    await stockholm.hover();
    await page.mouse.down();

    await spain.hover();
    await page.mouse.up();

    const washington = await page.locator('#box3');
    const unitedstates = await page.locator('#box103');

    await washington.dragTo(unitedstates);

    await page.waitForTimeout(3000);

})