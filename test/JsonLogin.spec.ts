import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import users from '../test-data/credential.json';

test('Valid user from JSON', async ({ page }) => {

    const loginPage = new LoginPage(page);

    await loginPage.navigate();

    await loginPage.login(
        users.validUser.username,
        users.validUser.password
    );

    await expect(page).toHaveURL(/inventory.html/);
});

test('Locked user from JSON', async ({ page }) => {

    const loginPage = new LoginPage(page);

    await loginPage.navigate();

    await loginPage.login(
        users.lockedUser.username,
        users.lockedUser.password
    );

    await expect(
        loginPage.errorMessage
    ).toContainText('Sorry, this user has been locked out');
});