import {test, expect} from '@playwright/test';

test('Mouse Hover', async({page})=>{
    await page.goto('https://demo.opencart.com/');

    const iframeElt = await page.frame({url: "https://challenges.cloudflare.com/cdn-cgi/challenge-platform/h/b/turnstile/if/ov2/av0/rcv/9utw3/0x4AAAAAAAAjq6WYeRDKmebM/light/fbE/new/normal/auto/"})

    const desktopHover = await iframeElt.locator('(//div[@id="narbar-menu"]//a)[1]');
    const macHover = await iframeElt.locator('(//div[@id="narbar-menu"]//a)[3]');

    await desktopHover.hover();
    await macHover.hover();

    await page.waitForTimeout(8000);
})