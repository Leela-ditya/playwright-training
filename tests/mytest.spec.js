import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  
  await page.goto('https://demoblaze.com/');
  await page.getByRole('link', { name: 'Log in' }).click();

  await page.locator('#loginusername').fill('paarivel');

  await page.locator('#loginpassword').fill('paari11');

  await page.getByRole('button', { name: 'Log in' }).click();
});

// npx playwright codegen -o tests/mytest.spec.js // auto generate code
// npx playwright codegen --target javascript
// npx playwright codegen --browser chromium 
// npx playwright codegen --device "iPhone 14 Pro Max"
// npx playwright codegen --viewport-size "1280,720"