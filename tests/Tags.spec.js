import { test, expect } from "@playwright/test";

test.skip("test1", { tag: "@sanity" }, async ({ page }) => {
  console.log("Test 1.........");
});
test.skip("test2", { tag: "@sanity" }, async ({ page }) => {
  console.log("Test 2.........");
});
test.skip("test3", { tag: "@reg" }, async ({ page }) => {
  console.log("Test 3.........");
});
test("test4 @integression", async ({ page }) => {
  console.log("Test 4.........");
});
test("test5 @unity", async ({ page }) => {
  console.log("Test 5.........");
});


// npx playwright test Tags --workers 1 --grep-invert "@reg" -> executes the opposite of reg test is (sanity)
// npx playwright test Tags --workers 1 --grep "@sanity" -> executes all sanity test arguments test
// npx playwright test Tags --workers 1 --grep "@reg|@sanity"



test('Instagram Login',{tag:['@Smoke Testing']}, async ({page})=>{
    await page.goto('https://www.instagram.com/');
    await expect(page).toHaveTitle("Instagram");
    await page.getByLabel('Phone number, username, or email').fill('9876543210');
    await page.waitForTimeout(10000);
    await page.getByLabel('Password').fill('abcd@1234');
    await page.getByText('Log in').click();
    
    await expect(page.getByText('The login information you entered is incorrect.')).toBeVisible();

});

test('Instagram SignUp',{tag:['@Regression Testing']}, async ({page})=>{
    await page.goto('https://www.instagram.com/');
    await expect(page).toHaveTitle("Instagram");
    await page.getByText('Sign up').click();
    
});