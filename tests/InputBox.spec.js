import { test, expect } from "@playwright/test";

test("Input Box", async ({ page }) => {
  await page.goto("https://testautomationpractice.blogspot.com/");

  // Input Box - Name
  await expect(await page.locator('//input[@id="name"]')).toBeVisible();
  await expect(await page.locator('//input[@id="name"]')).toBeEmpty();
  await expect(await page.locator('//input[@id="name"]')).toBeEditable();
  await expect(await page.locator('//input[@id="name"]')).toBeEnabled();

  await page.fill("//input[@id='name']", "Paarivel");

  await page.waitForTimeout(5000); //pausing code
});
