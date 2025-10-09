const {test, expect} = require("@playwright/test");

//fixture means a setup function that runs before each test
//test is a function that takes a callback function as an argument
test("Home Page Test", async({page})=>{ 
    // Navigate to the home page
    await page.goto("https://www.flipkart.com/");

    const getTitle = page.title();
    console.log("Page Title: ", getTitle);
    
    await expect(page).toHaveTitle("Online Shopping Site for Mobiles, Electronics, Furniture, Grocery, Lifestyle, Books & More. Best Offers!");

    await expect(page).toHaveURL("https://www.flipkart.com/");

    await page.close();

});