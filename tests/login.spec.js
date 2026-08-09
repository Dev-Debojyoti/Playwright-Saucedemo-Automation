import { test, expect } from '@playwright/test';

test.describe('Login Page', () => {


    // Login Helper Function

    const login = async (page, username, password) => {

        await page.getByPlaceholder('Username').fill(username);
        await page.getByPlaceholder('Password').fill(password);
        await page.getByRole('button', { name: 'Login' }).click();

    };


    // ErrorMessage Helper Function

    const verifyErrorMessage = async (page, expectedErrorMessage) => {

        await expect(page.locator('[data-test="error"]')).toContainText(expectedErrorMessage);
    };



    test.beforeEach(async ({ page }) => {
        await page.goto('https://www.saucedemo.com/');

    })

    test('LOGIN_001 - Verify successful login with valid credentials', async ({ page }) => {

        // Verify The Text Swag Labs is correctly displayed on the page
        await expect(page.getByText('Swag Labs')).toBeVisible();


        // Verify The login button is correctly displayed on the page
        await expect(page.getByRole('button', { name: 'Login' })).toBeVisible();


        await login(page, 'standard_user', 'secret_sauce');


        // Verify page Url after Login
        await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');


        // Verify the text Products is visible properly on the page.
        await expect(page.getByText('Products')).toBeVisible();

    });





    test('LOGIN_002 - Verify unsuccessful login with Invalid Username', async ({ page }) => {

        await login(page, 'username', 'secret_sauce');

        // Verify after clicking on Login button with invalid Username the error message is visible

        await verifyErrorMessage(page, 'Epic sadface: Username and password do not match any user in this service');
    });





    test('LOGIN_003 - Verify unsuccessful login with Invalid Password', async ({ page }) => {

        await login(page, 'standard_user', 'password');

        // Verify after clicking on Login button with invalid Password the error message should be visible

        await verifyErrorMessage(page, 'Epic sadface: Username and password do not match any user in this service');
    });





    test('LOGIN_004 - Verify unsuccessful login with empty Username field', async ({ page }) => {

        await login(page, '', 'secret_sauce');

        // Verify after clicking on Login button with empty Username field, the error message should be visible

        await verifyErrorMessage(page, 'Epic sadface: Username is required');
    });




    test('LOGIN_005 - Verify unsuccessful login with empty Password field', async ({ page }) => {

        await login(page, 'standard_user', '');

        // Verify after clicking on Login button with empty Password field, the error message should be visible

        await verifyErrorMessage(page, 'Epic sadface: Password is required');
    });





    test('LOGIN_006 - Verify Invalid Login (locked user) with specific locked user credentials', async ({ page }) => {

        await login(page, 'locked_out_user', 'secret_sauce')

        /* Verify after clicking on Login button with the locked user username & valid password 
         the error message should be visible */

        await verifyErrorMessage(page, 'Epic sadface: Sorry, this user has been locked out.');

    });


});