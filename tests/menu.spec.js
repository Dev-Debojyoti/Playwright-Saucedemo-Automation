import { test, expect } from '@playwright/test';

// login helper function

async function login(page, username, password){

    await page.goto('https://www.saucedemo.com');
       
    await page.getByPlaceholder('Username').fill(username);
    await page.getByPlaceholder('Password').fill(password);
    await page.getByRole('button', { name: 'Login' }).click();

}


test.describe('Menu Page', () => {

    test.beforeEach(async ({ page }) => {

        await login(page, 'standard_user', 'secret_sauce');

    });


    test('MENU_001 - Verify user can log out successfully', async({ page }) => {

        // Open the menu

        await page.getByRole('button', { name: 'Open Menu' }).click();

        // Click on Logout

        await page.getByRole('link', { name: 'Logout' }).click();

        // Verify user is navigated to Login page

        await expect(page).toHaveURL('https://www.saucedemo.com/');

        // Verify Login button is visible

        await expect(page.getByRole('button', { name: 'Login' })).toBeVisible();

    
    });


    test('MENU_002 - Verify reset app state clears cart', async({ page }) => {

        // Add a Product to Cart

        await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();

        // Verify Cart badge gets updated to 1

        await expect(page.locator('[data-test="shopping-cart-badge"]')).toHaveText('1');

        // Click on menu

        await page.getByRole('button', { name: 'Open Menu' }).click();

        // Click on Reset Application state
        
        await page.getByRole('link', { name: 'Reset App State' }).click();

        // Verify Cart badge value reset to 0

        await expect(page.locator('[data-test="shopping-cart-badge"]')).toHaveCount(0);


    });


    test('MENU_003 - Verify about page user navigation', async({ page }) => {

        // Click on menu

        await page.getByRole('button', { name: 'Open Menu' }).click();

        // Click on Reset Application state

        await page.getByRole('link', { name: 'About' }).click();

        // Verify Page should navigate to the desired Page Url on clicking About.

        await expect(page).toHaveURL('https://saucelabs.com/');

    });

});
