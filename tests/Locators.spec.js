import { test, expect } from "@playwright/test";

test("Locators Test", async ({ page }) => {
  // Navigate to the home page
  await page.goto("https://www.demoblaze.com/index.html");

  // Click on the login button - Property
  // await page.locator('id=login2').click();
  await page.click("id=login2");

  //provide username - CSS
  // await page.locator('#loginusername').fill('Raju Bhai');
  await page.fill("#loginusername", "Rajubhai");

  //provide password - CSS
  await page.fill("input[id='loginpassword']", "rukumini");

  // Click on the login button - XPath
  await page.click("//button[@type='button' and normalize-space()='Log in']");

  //verify the logout link is visible - XPath
  // await expect(page.locator('#logout2')).toBeVisible();
  const logoutLink = await page.locator("//a[normalize-space()='Log out']");
  await expect(logoutLink).toBeVisible();

  await page.close();
});
