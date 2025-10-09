import { test, expect } from "@playwright/test";

test.only("Alert with OK", async ({ page }) => {
  await page.goto("https://testautomationpractice.blogspot.com/");

  await page.on("dialog", async (dialog) => {
    expect(dialog.type()).toBe("alert");
    expect(dialog.message()).toContain("I am an alert box!");
    await dialog.accept();
  });

  await page.click('//button[normalize-space()="Simple Alert"]');

  await page.waitForTimeout(3000);
});

// Confirmation Alert
test.skip("Confirmation Alert with OK and Cancel", async ({ page }) => {
  await page.goto("https://testautomationpractice.blogspot.com/");

  await page.on("dialog", async (dialog) => {
    expect(dialog.type()).toBe("confirm");
    expect(dialog.message()).toContain("Press a button!");
    await dialog.accept();
    // await dialog.dismiss();
  });

  await page.click('//button[normalize-space()="Confirmation Alert"]');

  await page.waitForTimeout(3000);
});

// Prompt Alert
test("Prompt Alert", async ({ page }) => {
  await page.goto("https://testautomationpractice.blogspot.com/");

  await page.on("dialog", async (dialog) => {
    expect(dialog.type()).toBe("prompt");
    expect(dialog.message()).toContain("Please enter your name:");
    expect(dialog.defaultValue()).toContain("Harry Potter");
    await dialog.accept('Raju Bhai');
    // await dialog.dismiss();
  });

  await page.click('//button[normalize-space()="Prompt Alert"]');

});


test('Handling Alerts & Popups Test', async ({page}) => {
    await page.goto('https://www.selenium.dev/documentation/webdriver/interactions/alerts/');

    // Handle JavaScript Alert
    page.once('dialog', dialog => {
        dialog.accept();
        console.log(`Dialog Type is: ${dialog.type()}`);
        console.log(`Alert message: ${dialog.message()}`);
    })
    await page.waitForTimeout(2000); // Wait for 5 seconds before triggering the alert
    await page.getByText('See an example alert', {exact: true}).click();

    page.once('dialog', dialog => {
        dialog.dismiss();
        console.log(`Dialog Type is: ${dialog.type()}`);
        console.log(`Confirm message: ${dialog.message()}`);
    })
    await page.waitForTimeout(2000); // Wait for 5 seconds before triggering the alert
    await page.getByText('See a sample confirm', {exact: true}).click();

    page.once('dialog', async(dialog) => {
        await dialog.accept("Playwright");
        console.log(`Dialog Type is: ${dialog.type()}`);
        console.log(`Prompt message: ${dialog.message()}`);
    })
    await page.waitForTimeout(2000); // Wait for 5 seconds before triggering the alert
    await page.getByText('See a sample prompt', {exact: true}).click();

});