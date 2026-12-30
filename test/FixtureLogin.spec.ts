import { test, expect } from '../fixtures/testFixtures';

test('Valid login using fixture',
    async ({ loginPage, page }) => {

    await loginPage.login(
        'standard_user',
        'secret_sauce'
    );

    await expect(page).toHaveURL(/inventory.html/);
});

test('Invalid login using fixture',
    async ({ loginPage }) => {

    await loginPage.login(
        'wrong_user',
        'wrong_password'
    );

    await expect(loginPage.errorMessage).toBeVisible();
});