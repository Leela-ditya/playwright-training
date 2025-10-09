import {test, expect} from '@playwright/test';

test.skip('Test1', async({page})=>{
    console.log('This is test 1..')
});

test('Test2', async({page, browserName})=>{
    console.log('This is test 2..')
    if ( browserName === "chromium") {
        test.skip();
    }
});

test('Test3', async({page})=>{
   test.fixme();
   console.log('This is test 3..')
});

test('Test4', async({page, browserName})=>{
    if ( browserName !== "chromium") {
        test.fail();
    }
    console.log('This is test 4..')
});

test('Test5', async({page})=>{
    test.fail();
    console.log('This is test 5..')
    expect(1).toBe(1);
});

test('Test6', async({page})=>{
    test.slow();
    test.setTimeout(5000);
    await page.goto('https://demoblaze.com/')
    console.log('This is test 6..')
});