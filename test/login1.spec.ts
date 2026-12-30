import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

const users = [
    {
        scenario: 'Invalid username',
        username: 'wrong_user',
        password: 'secret_sauce'
    },
    {
        scenario: 'Invalid password',
        username: 'standard_user',
        password: 'wrong_password'
    },
    {
        scenario: 'Locked account',
        username: 'locked_out_user',
        password: 'secret_sauce'
    }
];

for (const user of users) {

    test(user.scenario, async ({ page }) => {

        const loginPage = new LoginPage(page);

        await loginPage.navigate();

        await loginPage.login(
            user.username,
            user.password
        );

        await expect(
            loginPage.errorMessage
        ).toBeVisible();
    });
}