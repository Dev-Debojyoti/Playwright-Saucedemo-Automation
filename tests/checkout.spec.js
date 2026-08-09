import { test, expect } from '@playwright/test';


async function login(page, username, password) {

    await page.goto('https://www.saucedemo.com');

    await page.getByPlaceholder('Username').fill(username);

    await page.getByPlaceholder('Password').fill(password);

    await page.getByRole('button', { name: 'Login' }).click();

}


async function addProductToCart(page) {

    await page.locator('button[data-test="add-to-cart-sauce-labs-backpack"]').click();

}

async function openCheckoutPage(page) {

    await page.locator('a[data-test="shopping-cart-link"]').click();

    await page.getByRole('button', { name: 'Checkout' }).click();
}


test.describe('Checkout page', () => {

    test.beforeEach(async ({ page }) => {

        await login(page, 'standard_user', 'secret_sauce');

        await addProductToCart(page);

        await openCheckoutPage(page);
    });


    test('CHECKOUT_001 - Verify successful checkout of product added to cart', async ({ page }) => {

        await expect(page).toHaveURL('https://www.saucedemo.com/checkout-step-one.html');

        await expect(page.getByText('Checkout: Your Information')).toBeVisible();

        await page.getByPlaceholder('First Name').fill('John');

        await page.getByPlaceholder('Last Name').fill('Doe');

        await page.getByPlaceholder('Zip/Postal Code').fill('10023');

        await page.getByRole('button', { name: 'Continue' }).click();

        await page.getByRole('button', { name: 'Finish' }).click();

        await expect(page.getByText('Thank you for your order!')).toBeVisible();

        await expect(page.getByText('Checkout: Complete!')).toBeVisible();

        await expect(page).toHaveURL('https://www.saucedemo.com/checkout-complete.html');

        await page.getByRole('button', { name: 'Back Home' }).click();


    });




    test('CHECKOUT_002 - Verify validation message with empty first name', async ({ page }) => {

        await page.getByPlaceholder('Last Name').fill('Doe');

        await page.getByPlaceholder('Zip/Postal Code').fill('12568');

        await page.getByRole('button', { name: 'Continue' }).click();

        const errorMessage = await page.locator('[data-test="error"]').textContent();

        console.log('The error message is ', errorMessage);

        await expect(errorMessage.includes('Error: First Name is required')).toBeTruthy();


    });





    test('CHECKOUT_003 - Verify validation message with empty last name', async ({ page }) => {

        await page.getByPlaceholder('First Name').fill('John');

        await page.getByPlaceholder('Zip/Postal Code').fill('12365');

        await page.getByRole('button', { name: 'Continue' }).click();

        const errorMessage = await page.locator('[data-test="error"]').textContent();

        console.log('The error message is ', errorMessage);

        await expect(errorMessage.includes('Error: Last Name is required')).toBeTruthy();


    });




    test('CHECKOUT_004 - Verify validation message with empty ZIP code', async ({ page }) => {


        await page.getByPlaceholder('First Name').fill('John');

        await page.getByPlaceholder('Last Name').fill('Doe');

        await page.getByRole('button', { name: 'Continue' }).click();

        const errorMessage = await page.locator('[data-test="error"]').textContent();

        console.log('The error message is ', errorMessage);

        await expect(errorMessage.includes('Error: Postal Code is required')).toBeTruthy();



    });



    test('CHECKOUT_005 - Verify user can cancel checkout', async ({ page }) => {


        await page.getByPlaceholder('First Name').fill('John');

        await page.getByPlaceholder('Last Name').fill('Doe');

        await page.getByPlaceholder('Zip/Postal Code').fill('10023');

        await page.getByRole('button', { name: 'Continue' }).click();

        await page.getByRole('button', { name: 'Cancel' }).click();

        await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');



    });




    test('CHECKOUT_006 - Verify checkout overview page', async ({ page }) => {

        await page.getByPlaceholder('First Name').fill('John');

        await page.getByPlaceholder('Last Name').fill('Doe');

        await page.getByPlaceholder('Zip/Postal Code').fill('10023');

        await page.getByRole('button', { name: 'Continue' }).click();

        await expect(page.getByText('Checkout: Overview')).toBeVisible();


    });


});

