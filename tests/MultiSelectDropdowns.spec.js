import { test, expect } from "@playwright/test";

test("MultiSelectDropdowns Test", async ({ page }) => {
  await page.goto("https://testautomationpractice.blogspot.com/");

  // select multiple options in the multi-select dropdown
  await page.selectOption("#colors", ["red", "blue", "green"]);

  //Assertions
  // 1) check number of options are present in select element
  // const optionsCount = await page.locator('#colors option');
  // await expect(optionsCount).toHaveCount(7);

  // 2) Check number of options in dropdown using JS array
  //   const optionsCount1 = await page.$$("#colors option");
  //   console.log("No.of.Options in dropdown:", optionsCount1.length);
  //   await expect(optionsCount1.length).toBe(7);

  // 3) Check if the selected options are present in the dropdown
  const content = await page.locator("#colors").textContent();
  await expect(content.includes('Blue')).toBeTruthy();

  await expect(content.includes('Black')).toBeFalsy();

  await page.waitForTimeout(2000);
});
