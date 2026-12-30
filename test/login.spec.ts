
import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

test.describe('Login Functionality', () => {

    let loginPage: LoginPage;

    test.beforeEach(async ({ page }) => {

        loginPage = new LoginPage(page);

        await loginPage.navigate();
    });

    test('Valid Login', async ({ page }) => {

        await loginPage.login(
            'standard_user',
            'secret_sauce'
        );

        await expect(page).toHaveURL(/inventory.html/);
    });

    test('Invalid Login', async () => {

        await loginPage.login(
            'invalid_user',
            'wrong_password'
        );

        await expect(loginPage.errorMessage)
            .toContainText('Username and password do not match');
    });

    test('Locked User Login', async () => {

        await loginPage.login(
            'locked_out_user',
            'secret_sauce'
        );

        await expect(loginPage.errorMessage)
            .toContainText('locked out');
    });
});