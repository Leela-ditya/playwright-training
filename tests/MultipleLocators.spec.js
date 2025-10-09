import { test, expect } from "@playwright/test";
import { link } from "fs";

test("Multiple locators", async ({ page }) => {
  await page.goto("https://www.demoblaze.com/index.html");

  // const listElements = await page.$$('//a');

  // for(const element of listElements){
  //     const text = await element.textContent();
  //     console.log(text);
  // expect(text).toBeTruthy(); // Check if the text is not empty
  // }

  //Locate all the elements displayed on home page
  page.waitForSelector("//div[@id='tbodyid']//h4/a");
  await page.waitForTimeout(2000); // Wait for 2 seconds to ensure elements

  const products = await page.$$("//div[@id='tbodyid']//h4/a");

  for (const product of products) {
    const productName = await product.textContent();
    console.log(productName);
  }
});
