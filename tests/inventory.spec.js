import { test, expect } from '@playwright/test';


// Helper function for login

async function login(page, username, password) {

    await page.goto('https://www.saucedemo.com/');

    await page.getByPlaceholder('Username').fill(username);

    await page.getByPlaceholder('Password').fill(password);

    await page.getByRole('button', { name: 'Login' }).click();

}


test.describe('Inventory Page', () => {

    test.beforeEach(async ({ page }) => {
        login(page, 'standard_user', 'secret_sauce');
    });


    test('INV_001 - Verify Inventory page loads successfully after login', async ({ page }) => {

        await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');

        await expect(page.getByText('Products')).toBeVisible();
    });



    test('INV_002 - Verify all 6 products are displayed properly', async ({ page }) => {

        await expect(page.locator('.inventory_list .inventory_item')).toHaveCount(6);

    });


    test('INV_003 - Verify the product name is displayed', async ({ page }) => {

        await expect(page.getByText('Sauce Labs Backpack')).toBeVisible();
    });




    test('INV_004 - Verify the product price is displayed', async ({ page }) => {

        await expect(page.getByText('$29.99')).toBeVisible();
    });



});