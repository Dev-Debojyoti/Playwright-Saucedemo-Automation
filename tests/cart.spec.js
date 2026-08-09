import { test, expect } from '@playwright/test';

// Login helper function

async function login(page, username, password) {

    await page.goto('https://www.saucedemo.com/');
    await page.getByPlaceholder('Username').fill(username);
    await page.getByPlaceholder('Password').fill(password);
    await page.getByRole('button', { name: 'Login' }).click();

}

test.describe('Cart Page', () => {

    test.beforeEach(async ({ page }) => {
        await login(page, 'standard_user', 'secret_sauce');
    });

    test('CART_001 - Verify user can add a single product', async ({ page }) => {

        await page.getByRole('button', { name: 'Add to cart' }).first().click();

        await expect(page.locator('.shopping_cart_badge')).toHaveText('1');

    });



    test('CART_002 - Verify user can add multiple product', async ({ page }) => {

        await page.getByRole('button', { name: 'Add to cart' }).nth(0).click();

        await page.getByRole('button', { name: 'Add to cart' }).nth(1).click();

        await expect(page.locator('span.shopping_cart_badge')).toHaveText('2');

    })




    test('CART_003 - Verify user can remove a single product', async ({ page }) => {

        await page.getByRole('button', { name: 'Add to cart' }).first().click();

        await page.getByRole('button', { name: 'Remove' }).click();

        await expect(page.locator('.shopping_cart_badge')).toHaveCount(0);


    })




    test('CART_004 - Verify cart page opens after adding products in cart', async ({ page }) => {

        await page.getByRole('button', { name: 'Add to cart' }).first().click();

        await page.locator('.shopping_cart_link').click();

        await expect(page).toHaveURL('https://www.saucedemo.com/cart.html');

        await expect(page.getByText('Your Cart')).toBeVisible();

    });



    test('CART_005 - Verify added product is present in the cart', async ({ page }) => {

        await page.getByRole('button', { name: 'Add to cart' }).nth(0).click();

        await page.locator('.shopping_cart_link').click();

        await expect(page.getByText('Sauce Labs Backpack', { text: 'true' })).toBeVisible();

        await expect(page.locator('.shopping_cart_badge')).toHaveCount(1); // or toHaveText('1')

    });


});

