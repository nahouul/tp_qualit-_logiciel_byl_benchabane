import { Given, When, Then, Before, After } from '@cucumber/cucumber';
import { chromium, Browser, Page, expect } from '@playwright/test';
let browser: Browser;
let page: Page;
// Hook exécuté avant chaque scénario
Before(async () => {
browser = await chromium.launch({
headless: false, // ← Mode headed
slowMo: 200 // Optionnel : ralentit les actions pour mieux voir
});
const context = await browser.newContext();
page = await context.newPage();
});
// Hook exécuté après chaque scénario
After(async () => {
await browser.close();
});
Given('je suis sur la page TodoMVC', async () => {
await page.goto('https://demo.playwright.dev/todomvc');
});
When('j’ajoute la tâche {string}', async (task: string) => {
await page.getByPlaceholder('What needs to be done?').fill(task);
await page.keyboard.press('Enter');
});
Then('la tâche {string} est visible dans la liste', async (task: string) => {
await expect(page.getByText(task)).toBeVisible();
});
When('je supprime la tâche {string}', async (task: string) => {
const todoItem = page.locator('li', { has: page.locator(`text="${task}"`) });
await todoItem.hover();
await todoItem.locator('.destroy').click();
});

Then("la tâche {string} n'est plus visible dans la liste", async (task: string) => {
await expect(page.getByText(task)).toHaveCount(0);
});

When('je coche la tâche {string}', async (task: string) => {
const todoItem = page.locator('li', { has: page.locator(`text="${task}"`) });
await todoItem.locator('input[type="checkbox"]').check();
});

Then('la tâche {string} apparaît comme terminée', async (task: string) => {
const todoItem = page.locator('li', { has: page.locator(`text="${task}"`) });
await expect(todoItem).toHaveClass(/completed/);
});
