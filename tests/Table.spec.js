import { test, expect } from "@playwright/test";

test("Handle Table Test", async ({ page }) => {
  await page.goto("https://testautomationpractice.blogspot.com/");

  const table = await page.locator('table[id="productTable"]');

  const columns = await table.locator("thead tr th");
  console.log("Total Columns: ", await columns.count()); //4
  expect(await columns.count()).toBe(4);

  const rows = await table.locator("tbody tr");
  console.log("Total rows: ", await rows.count()); //5
  expect(await rows.count()).toBe(5);

  // Select checkbox for product 4
//   const matchedRow = rows.filter({
//     has: page.locator("td"),
//     hasText: "Smartwatch",
//   });
//   await matchedRow.locator('input[type="checkbox"]').click();

  // Select multiple products by re-usable function
    await selectProducts(rows, page, "Smartphone");
    await selectProducts(rows, page, "Tablet");
    await selectProducts(rows, page, "Wireless Earbuds");

  await page.waitForTimeout(3000);
});

async function selectProducts(rows, page, productNames){
    const matchedRow = rows.filter({
    has: page.locator("td"),
    hasText: productNames,
  });
  await matchedRow.locator('input[type="checkbox"]').check();
}
