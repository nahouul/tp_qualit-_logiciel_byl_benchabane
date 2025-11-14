import { test, expect } from "@playwright/test";
import { TodoPage } from "../pages/TodoPage";

test("Multiple tasks scenario", async ({ page }) => {
  const todoPage = new TodoPage(page);
  
  await todoPage.goto();
  await todoPage.addTask("Acheter du pain");
  await todoPage.addTask("Aller courir");
  await expect(page.getByText("Acheter du pain")).toBeVisible();
  await expect(page.getByText("Aller courir")).toBeVisible();
  const listItem = page.locator("li").filter({ hasText: "Acheter du pain" });
  await listItem.hover();
  await listItem.locator("button").click();
  await expect(page.getByText("Acheter du pain")).not.toBeVisible();
  await expect(page.getByText("Aller courir")).toBeVisible();
  await page.pause();

});