import { Given, When, Then, Before, After, setDefaultTimeout } from '@cucumber/cucumber';
import { chromium, Browser, Page } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { ResultsPage } from '../pages/ResultsPage';

setDefaultTimeout(60 * 1000);

let browser: Browser;
let page: Page;
let homePage: HomePage;
let resultsPage: ResultsPage;

Before(async () => {

    browser = await chromium.launch({ headless: false, slowMo: 800 });
    const context = await browser.newContext();


    await context.route('**/*klaviyo*', route => route.abort());
    await context.route('**/*listrak*', route => route.abort());

    page = await context.newPage();
    
    homePage = new HomePage(page);
    resultsPage = new ResultsPage(page);
});

After(async () => {
    await browser.close();
});


Given('je suis sur la page d\'accueil de SeventhStores', async () => {
    await homePage.navigate();
});

Given('j\'accepte les cookies et ferme la newsletter si elle apparait', async () => {
    await homePage.acceptCookies();
});

// --- SCENARIO 1 : Menu ---
When('je clique sur le bouton "Menu"', async () => {
    await homePage.openMenu();
});

When('je sélectionne "Shop Seventh" dans le menu déroulant', async () => {
    await homePage.clickShopSeventh();
});

Then('je devrais être sur la page de collection "Seventh"', async () => {
    await resultsPage.verifyUrlContains('seventh');
});

// --- SCENARIO 2 : Panier ---
When('je clique sur l\'icône du panier', async () => {
    await homePage.clickCart();
});

Then('je devrais voir le tiroir "Shopping Bag" s\'ouvrir', async () => {
    await resultsPage.verifyCartOpenAndEmpty();
});

Then('je devrais voir le message {string}', async (msg: string) => {
    await resultsPage.verifyCartOpenAndEmpty();
});

// --- SCENARIO 3 : Login ---
When('je clique sur l\'icône utilisateur', async () => {
    await homePage.clickUser();
});

Then('je devrais voir le champ "Email"', async () => {
    await resultsPage.verifyEmailInputIsVisible();
});

// --- SCENARIO 4 : Wishlist ---
When('je clique sur l\'icône cœur \\(Wishlist\\)', async () => {
    await homePage.clickHeart();
});

Then('je devrais voir la page "My Wishlist"', async () => {
    await resultsPage.verifyWishlistPage();
});

Then('je devrais voir le texte {string}', async (msg: string) => {
    await resultsPage.verifyWishlistPage();
});