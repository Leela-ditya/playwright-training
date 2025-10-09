import { test, expect } from "@playwright/test";

test("RadioButtons Test", async ({ page }) => {
  await page.goto("https://testautomationpractice.blogspot.com/");

  // Radio
  await page.locator("//input[@value='male']").check(); // male radio button
  await expect(await page.locator("//input[@value='male']")).toBeChecked();
  await expect(
    await page.locator("//input[@value='male']").isChecked()
  ).toBeTruthy();

  await expect(
    await page.locator("//input[@value='female']").isChecked()
  ).toBeFalsy(); // female radio button should not be checked

  await page.waitForTimeout(2000);
});
