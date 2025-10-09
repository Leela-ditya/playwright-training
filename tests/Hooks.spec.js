import {test, expect} from '@playwright/test';

let page;

// where beforeEach their beforeAll
test.beforeEach(async({browser})=>{
    page = await browser.newPage();
    await page.goto('https://demoblaze.com/')

    //login
    await page.locator('#login2').click();
    await page.fill('#loginusername', 'Paarivel');
    await page.fill('#loginpassword', 'kannen');
    await page.click('//button[text()="Log in"]');
});

test('Hooks Homepage', async()=>{
    //Homepage
    const products = await page.$$('//a[@class="hrefch"]');
    expect(products).toHaveLength(9);

    await page.waitForTimeout(3000);
})

test('Hooks Add to Cart', async()=>{

    //add to cart
    await page.locator('//a[text()="Samsung galaxy s7"]').click();
    await page.locator('//a[text()="Add to cart"]').click();

    page.on('dialog', async dialog=>{
        expect(dialog.message()).toContain('Product added.');
        await dialog.accept();
    })

    await page.waitForTimeout(3000);
})

// // where afterEach their afterAll
test.afterEach(async()=>{
     //logout
    await page.locator('#logout2').click();
});