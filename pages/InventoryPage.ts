import { Page, Locator } from '@playwright/test';

export class InventoryPage {

    readonly addToCartButton: Locator;
    readonly cartBadge: Locator;
    readonly menuButton: Locator;
    readonly logoutButton: Locator;

    constructor(page: Page) {

        this.addToCartButton = page.locator(
            '#add-to-cart-sauce-labs-backpack'
        );

        this.cartBadge = page.locator(
            '.shopping_cart_badge'
        );

        this.menuButton = page.locator(
            '#react-burger-menu-btn'
        );

        this.logoutButton = page.locator(
            '#logout_sidebar_link'
        );
    }

    async addProductToCart() {

        await this.addToCartButton.click();
    }

    async logout() {

        await this.menuButton.click();

        await this.logoutButton.click();
    }
}