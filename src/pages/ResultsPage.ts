import { Page, Locator, expect } from '@playwright/test';

export class ResultsPage {
    readonly page: Page;

    readonly cartDrawerTitle: Locator;
    readonly cartEmptyMsg: Locator;
    readonly loginEmailInput: Locator;
    readonly wishlistTitle: Locator;
    readonly wishlistEmptyMsg: Locator;

    constructor(page: Page) {
        this.page = page;

        this.cartDrawerTitle = page.getByText('Shopping Bag').first();
        this.cartEmptyMsg = page.getByText('Your bag is currently empty.');

        this.loginEmailInput = page.locator('input[placeholder="Email"]:visible');
        
        this.wishlistTitle = page.getByText('My Wishlist');
        this.wishlistEmptyMsg = page.getByText("There's nothing here yet");
    }


    async verifyUrlContains(text: string) {
        await expect(this.page).toHaveURL(new RegExp(text));
    }

    async verifyCartOpenAndEmpty() {
        await expect(this.cartDrawerTitle).toBeVisible();
        await expect(this.cartEmptyMsg).toBeVisible();
    }

    async verifyEmailInputIsVisible() {
        await expect(this.loginEmailInput).toBeVisible();
    }

    async verifyWishlistPage() {
        await expect(this.wishlistTitle).toBeVisible();
        await expect(this.wishlistEmptyMsg).toBeVisible();
    }
}