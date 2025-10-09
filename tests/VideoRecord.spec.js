import { test, expect } from "@playwright/test";

test("Video Record Test", async ({ page }) => {
  // Navigate to the home page
  await page.goto("https://www.demoblaze.com/index.html");

  // Click on the login button - Property
  await page.click("id=login2");

  //provide username - CSS
  await page.fill("#loginusername", "Rajubhai");

  //provide password - CSS
  await page.fill("input[id='loginpassword']", "rukumini");

  // Click on the login button - XPath
  await page.click("//button[@type='button' and normalize-space()='Log in']");

  //verify the logout link is visible - XPath
  const logoutLink = await page.locator("//a[normalize-space()='Log o']");
  await expect(logoutLink).toBeVisible();

  await page.close();
});
