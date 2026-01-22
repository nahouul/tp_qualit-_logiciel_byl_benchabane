import { Page, Locator } from '@playwright/test';

export class HomePage {
    readonly page: Page;

    readonly cookieButton: Locator;
    readonly menuButton: Locator;
    readonly shopSeventhLink: Locator;
    readonly cartIcon: Locator;
    readonly userIcon: Locator;
    readonly heartIcon: Locator;

    constructor(page: Page) {
        this.page = page;

        this.cookieButton = page.getByRole('button', { name: /Accept/i });

        this.menuButton = page.getByText('Menu').first();
        this.cartIcon = page.locator('a[href*="cart"], button[aria-label*="Cart"]').first();
        this.userIcon = page.locator('a[href*="account"], a[href*="login"]').first();
        this.heartIcon = page.locator('a[href*="wishlist"]').first();
        this.shopSeventhLink = page.getByRole('link', { name: 'Shop Seventh' }).first();
    }

    async navigate() {
        await this.page.goto('https://seventhstores.com/');
        await this.page.waitForLoadState('domcontentloaded');
    }

    async acceptCookies() {
        try {
            if (await this.cookieButton.isVisible({ timeout: 5000 })) {
                await this.cookieButton.click();
            }
        } catch (e) {
            console.log("Cookies déjà gérés ou absents");
        }
    }

    async openMenu() {
        await this.menuButton.click();
        await this.page.waitForTimeout(500); 
    }

    async clickShopSeventh() {
        await this.shopSeventhLink.waitFor({ state: 'visible' });
        await this.shopSeventhLink.click();
    }

    async clickCart() {
        await this.cartIcon.click();
    }

    async clickUser() {
        await this.userIcon.click();
    }

    async clickHeart() {
        await this.heartIcon.click();
    }
}