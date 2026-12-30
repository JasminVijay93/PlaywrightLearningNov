import { test, expect } from '@playwright/test';

test.describe('End to End Purchase', () => {

    test.beforeEach(async ({ page }) => {

        await page.goto('https://www.saucedemo.com/');

        await page.locator('#username').fill('standard_user');
        await page.locator('#password').fill('secret_sauce');
        await page.locator('#login-button').click();

        await expect(page).toHaveURL(/inventory.html/);
    });

    test('Complete Product Purchase', async ({ page }) => {

        await test.step('Sort products by price', async () => {

            await page.locator('.product_sort_container')
                .selectOption('lohi');
        });

        await test.step('Add product to cart', async () => {

            await page.locator('.inventory_item')
                .first()
                .getByRole('button', { name: 'Add to cart' })
                .click();

            await expect(page.locator('.shopping_cart_badge'))
                .toHaveText('1');
        });

        await test.step('Verify cart and checkout', async () => {

            await page.locator('.shopping_cart_link').click();

            await expect(page.locator('.cart_item'))
                .toHaveCount(1);

            await page.locator('#checkout').click();
        });

        await test.step('Enter customer details', async () => {

            await page.locator('#first-name').fill('Test');
            await page.locator('#last-name').fill('Customer');
            await page.locator('#postal-code').fill('HX1 1AA');

            await page.locator('#continue').click();
        });

        await test.step('Complete purchase', async () => {

            await page.locator('#finish').click();

            await expect(page.locator('.complete-header'))
                .toHaveText('Thank you for your order!');

            await page.screenshot({
                path: 'screenshots/order-confirmation.png',
                fullPage: true
            });
        });
    });
});