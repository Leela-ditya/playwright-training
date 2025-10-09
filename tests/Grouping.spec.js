import { test, expect } from "@playwright/test"; 

test.beforeAll(async () => {
  console.log("This is before All Hook...");
});

test.afterAll(async () => {
  console.log("This is after All Hook...");
});

test.beforeEach(async () => {
  console.log("This is before each Hook...");
});

test.afterEach(async () => {
  console.log("This is After each Hook...");
});

test.describe.only("Group 1",() => {
  test("Test1", async ({ page }) => {
    console.log("Test 1....");
  });
  test("Test2", async ({ page }) => {
    console.log("Test 2....");
  });
});

test.describe.skip("Group 2",() => {
  test("Test3", async ({ page }) => {
    console.log("Test 3....");
  });
  test("Test4", async ({ page }) => {
    console.log("Test 4....");
  });
});

// npx playwright test Grouping --workers=1 --project chromium --headed


test.describe('Smoke Testing', () => {
    test('Test 1', async ({ page }) => {
        await page.goto('https://playwright.dev/');
        await expect(page).toHaveTitle("Fast and reliable end-to-end testing for modern web apps | Playwright");
        await expect(page.getByRole('link', { name: 'Get started' })).toBeVisible();
    })
})

test.describe('Regression Testing', () => {
    test('Test 2', async ({ page }) => {
        await page.goto('https://www.youtube.com/');
        await page.getByPlaceholder('Search', { exact: true }).first().click();
        await page.getByPlaceholder('Search').fill('New York Nagaram Tamil Song');
        await page.keyboard.press('Enter');
    })
})