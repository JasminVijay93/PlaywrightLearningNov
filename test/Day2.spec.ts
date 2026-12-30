import { test , expect } from '@playwright/test';

test ( 'Product added to cart' , async ({ page } ) => {
    
    await page.goto('https://www.saucedemo.com/');
    await page.locator('#user-name').fill('standard_user');
    await page.getByPlaceholder('Password').fill('secret_sauce');
    await page.getByRole('button', { name :'Login'}).click();

    await expect(page).toHaveTitle('Swag Labs');
    //await expect(page.getByRole('heading', {name : 'Products'})).toBeVisible();
    await expect(page.url()).toContain('inventory.html');

    await page.locator('.inventory_item')
  .filter({ hasText: 'Sauce Labs Bike Light' })
  .getByRole('button', { name: 'Add to cart' })
  .click();

    await expect(page.locator('[data-test="remove-sauce-labs-bike-light"]')).toBeVisible();


    await page.locator('[data-test="shopping-cart-link"]').click();

    await page.locator('#checkout').click();
})