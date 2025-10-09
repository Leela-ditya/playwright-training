import { test, expect } from "@playwright/test";

test("Assertions", async ({ page }) => {
  await page.goto("https://demo.nopcommerce.com/register?returnUrl=%2F");

  // expect(page).toHaveURL() Page has URL
  await expect(page).toHaveURL(
    "https://demo.nopcommerce.com/register?returnUrl=%2F"
  );

  // expect (page).toHaveTitle() Page has title
  await expect(page).toHaveTitle("nopCommerce demo store. Register");

  // expect (locator).toBeVisible() Element is visible
  const logoText = await page.locator(".header-logo");
  await expect(logoText).toBeVisible();

  // expect(locator).toBeEnabled() Control is enabled, expect(locator).toBeDisabled() Element is disabled
  const searchboxInput = await page.locator("#small-searchterms");
  await expect(searchboxInput).toBeEnabled(); // toBeDisabled() is the opposite

  // expect(locator).toBeChecked() Radio/Checkbox is checked
  const maleRadioButton = await page.locator("#gender-male"); 
  maleRadioButton.click(); // Click the radio button
  await expect(maleRadioButton).toBeChecked();

  const newsletterCheckbox = await page.locator("#Newsletter"); // Checkbox Button
  await expect(newsletterCheckbox).toBeChecked();

  // expect (locator).toHaveAttribute() Element has attribute 
  const registerButton = await page.locator("#register-button");
  await expect(registerButton).toHaveAttribute("type", "submit");
  
  // expect (locator).toHaveText() Element matches text
  const registerh1 = await page.locator('.page-title h1');
  await expect(registerh1).toHaveText('Register');

  // expect(locator).toContainText() Element contains text
  const personalDetailsText = await page.locator("//strong[contains(text(),'Company Details')]");
  await expect(personalDetailsText).toContainText("Company De");

  // expect(locator).toHaveValue(value) Input has a value
  const emailInput = await page.locator("#Email");
  emailInput.fill("test@gmail.com");
  await expect(emailInput).toHaveValue("test@gmail.com");

  // expect (locator).toHaveCount() List of elements has given length
  const countryOptionsCount = await page.locator('#customerCurrency option');
    await expect(countryOptionsCount).toHaveCount(2);

    await expect(page).toHaveScreenshot();
});



test('Assertions Test', async ({ page }) => {
    await page.goto('https://www.youtube.com/');
    await page.getByPlaceholder('Search', { exact: true }).first().click();
    await expect(page.getByPlaceholder('Search', { exact: true })).toBeVisible();
    await expect(page.getByPlaceholder('Search', { exact: true })).toBeEnabled();
    await expect(page.getByPlaceholder('Search', { exact: true })).toBeEditable();
    await expect(page.getByPlaceholder('Search', { exact: true })).toBeEmpty();


    await page.getByPlaceholder('Search', { exact: true }).first().click();
    await page.getByPlaceholder('Search').fill('Playwright Tutorial');
    await page.keyboard.press('Enter');
    await expect(page).toHaveURL("https://www.youtube.com/results?search_query=Playwright+Tutorial");
    await page.getByText('Automation Testing - Playwright With JavaScript Tutorials - From Basic To Advanced').hover();
    await page.getByText('Automation Testing - Playwright With JavaScript Tutorials - From Basic To Advanced').click();
    // Soft Assertion
    await expect.soft(page.locator('yt-formatted-string[title="#1-What is Playwright"]')).toHaveText('#1-What is Playwright');
    await expect(page.locator('//h1')).toHaveCount(4);

});