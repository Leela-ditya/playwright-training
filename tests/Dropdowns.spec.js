import { test, expect } from "@playwright/test";

test("Dropdowns Test", async ({ page }) => {
  await page.goto("https://testautomationpractice.blogspot.com/");

  // Multiple ways to select the dropdown element
  // await page.locator("#country").selectOption({ label: "Germany" }); //label, mostly used
  // await page.waitForTimeout(2000);
  // await page.locator("#country").selectOption("India"); //visible text, mostly used
  // await page.waitForTimeout(2000);
  // await page.locator("#country").selectOption({ value: "uk" }); //value text
  // await page.waitForTimeout(2000);
  // await page.locator("#country").selectOption({ index: 2 }); //index
  // await page.waitForTimeout(2000);
  // await page.selectOption("#country", "Australia"); //using selectOption method


//Assertions
// 1) check number of options in dropdown - Approach1 
const options = await page.locator("#country option") 
await expect(options).toHaveCount(10);

// 2) check number of options in dropdown - Approch2 
const optionsCount = await page.$$("#country option");
console.log("Number of options in dropdown:", optionsCount.length);
await expect(optionsCount.length).toBe(10);

//3) check presence of value in the dropdown - Appraoch3
// const options = await page.locator("#country option");
// await expect(options.includes("India")).toBeTruthy();

//4) check presence of value in the dropdown - Approach4
const optionsValues = await page.$$('#country option');

for(const option of optionsValues){
  console.log(await option.textContent());
  let value = await option.textContent();
  if(value.includes("France")) {
    // console.log("India is present in the dropdown");
    await page.selectOption("#country", "Australia");
    break;
  }
}

  await page.waitForTimeout(2000); // Wait for the dropdown to update
});
