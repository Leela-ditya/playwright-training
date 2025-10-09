import {test, expect} from '@playwright/test';
import { LoginPage } from '../Pages/Loginpage';
import { Homepage } from '../Pages/Homepage';
import { Cartpage } from '../Pages/Cartpage';
import { execPath } from 'process';

test('POM test', async({page})=>{
    
    //Login
    const login = new LoginPage(page);
    await login.gotoLoginPage();
    await login.login('Rajubhai', 'rukumini');
    await page.waitForTimeout(3000);

    //Home
    const homepage = new Homepage(page);
    await homepage.addProductToCart("Nexus 6");
    await page.waitForTimeout(3000);
    await homepage.gotoCart();

    //Cart
    const cart = new Cartpage(page);
    await page.waitForTimeout(3000);
    const status = await cart.checkProductInCart('Nexus 6');
    expect(await status).toBe(true);
}); 