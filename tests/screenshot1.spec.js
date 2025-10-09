import { test, expect } from "@playwright/test";

test("page screenshot", async ({ page }) => {
  await page.goto("https://www.myntra.com/");
  await page.screenshot({
    path: "tests/screenshots/" + Date.now() + "Homepage.png",
  });
});

test("full page screenshot", async ({ page }) => {
  await page.goto("https://www.myntra.com/");
  await page.waitForTimeout(8000);
  await page.screenshot({
    path: "tests/screenshots/" + "Fullpage.png",
    fullPage: true,
  });
});
test("element screenshot", async ({ page }) => {
  await page.goto("https://www.myntra.com/");
  await page.waitForTimeout(8000);
  await page
    .locator('footer[class="desktop-footerContainer"]')
    .screenshot({ path: "tests/screenshots/" + Date.now() + "Element.png" });
});

// package-lock.json - to take all steps screenshot
/* 
    use: {
        screenshot: 'on';
    }
*/

test('Screenshot',async({page})=>{
    await page.goto('https://github.com/Leela-ditya');
    await page.locator('header').screenshot({path: './screenshot/header.png'});
    await page.screenshot({path: './screenshot/currentpage.png'});
    await page.screenshot({path: './screenshot/fullpage.png',fullPage:true});
});