import { test, expect } from "@playwright/test";

test("Multiple tasks scenario", async ({ page }) => {
  await page.goto("https://demo.playwright.dev/todomvc/");
  await page.getByPlaceholder("What needs to be done?").fill("Acheter du pain");
  await page.keyboard.press("Enter");
  await page.getByPlaceholder("What needs to be done?").fill("Aller courir");
  await page.keyboard.press("Enter");
  const item = page.getByText("Acheter du pain");
  await item.hover();
  await item.locator("button.destroy").click();
  await expect(page.getByText("Aller courir")).toBeVisible();
  await expect(page.getByText("Acheter du pain")).not.toBeVisible();
});
