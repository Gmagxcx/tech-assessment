import { expect } from '@playwright/test';

export class CheckoutPage {
    constructor(page) {
        this.page = page;
        this.addBackpack = page.getByTestId('add-to-cart-sauce-labs-backpack');
        this.addShirt = page.getByTestId('add-to-cart-sauce-labs-bolt-t-shirt');
        this.cartLink = page.getByTestId('shopping-cart-link');
        this.checkoutButton = page.getByTestId('checkout');
        this.firstNameInput = page.getByTestId('firstName');
        this.lastNameInput = page.getByTestId('lastName');
        this.postalCodeInput = page.getByTestId('postalCode');
        this.continueButton = page.getByTestId('continue');
        this.finishButton = page.getByTestId('finish');
        this.backToProducts = page.getByTestId('back-to-products');
    }

    async addItemToCart() {
        await this.addBackpack.click();
        await this.addShirt.click();
    }

    async goToCart() {
        await this.cartLink.click();
    }

    async verifyCartItems() {
        await expect(this.page.getByText('Sauce Labs Backpack').first()).toBeVisible();
        await expect(this.page.getByText('Sauce Labs Bolt T-Shirt').first()).toBeVisible();
    }

    async startCheckout() {
        await this.checkoutButton.click();
    }

    async fillInformation(first, last, postal) {
        await this.firstNameInput.fill(first);
        await this.lastNameInput.fill(last);
        await this.postalCodeInput.fill(postal);
    }

    async continue() {
        await this.continueButton.click();
    }

    async finishOrder() {
        await this.finishButton.click();
    }

    async returnToProducts() {
        await this.backToProducts.click();
    }
}
