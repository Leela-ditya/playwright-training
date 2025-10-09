import { test, expect } from "@playwright/test";

test("OrangeHRM Login Test", async ({ page }) => {
  // Navigate to the OrangeHRM login page
  await page.goto(
    "https://opensource-demo.orangehrmlive.com/web/index.php/auth/login"
  );

  // Wait for the login form to be visible
  await page.waitForSelector("form");

  // page.getByAltText() to locate an element, usually image, by its text alternative
  const logo = await page.getByAltText("company-branding");
  await expect(logo).toBeVisible();

  // page.getByPlaceholder() to locate an input by placeholder
  await page.getByPlaceholder("Username").fill("Admin");

  // page.getByLabel() to locate a form control by associated label's text
  // await page.getByLabel('Password').fill('admin123');
  await page
    .locator("//label[text()='Password']/following::input[@name='password']")
    .fill("admin123");

  //{type: 'submit'} to submit the form
  await page.getByRole("button", { name: "Login" }).click();

  // Verify that the user is logged in by checking for a specific element on the dashboard
  const dashboardActiveUser = await page.textContent(".oxd-text oxd-text--p");
  await expect(dashboardActiveUser).toContain("My Actions");

  // page.getByText() to locate by text content
  // const visible = ;
  await expect(await page.getByText("Time at Work")).toBeVisible();

  // page.getByTitle() to locate an element by its title attribute
  await expect(page.getByTitle("Unassigned").first()).toHaveText("Unassigned");

  // page.getByTestId() to locate an element based on its data-testid attribute (other attributes can be configured).
  //   await expect(page.getByTestId("value")).toBeVisible();
});
