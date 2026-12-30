import { test, expect } from '../fixtures/testFixtures';
import { InventoryPage } from '../pages/InventoryPage';

test('Verify add to cart functionality',
    async ({ page, loginPage }) => {

    const inventoryPage = new InventoryPage(page);

    await loginPage.login(
        'standard_user',
        'secret_sauce'
    );

    await inventoryPage.addProductToCart();

    await expect(
        inventoryPage.cartBadge
    ).toHaveText('1');


    await page.screenshot({ path: 'screenshots/add-to-cart.png' , fullPage: true });
});