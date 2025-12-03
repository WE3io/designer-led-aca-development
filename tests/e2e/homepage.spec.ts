import { test, expect } from "@playwright/test";

test("homepage loads", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: /Designer-Led ACA Template/i })).toBeVisible();
});

test("navigation links work", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: /Go to Dashboard/i }).click();
  // Note: This will redirect to sign in if not authenticated
  await expect(page).toHaveURL(/.*dashboard.*/);
});

