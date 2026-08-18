import { expect, test, type Page } from "@playwright/test";

test.describe("No console errors", () => {
  test("Home page should not error", async ({ page }) => {
    const errors = collectConsoleErrors(page);
    const response = await page.goto("./");
    expect(response?.ok()).toBeTruthy();
    await expect(page.getByText("FashionHub", { exact: true })).toBeVisible();
    expect(errors).toEqual([]);
  });

  test.fixme("About page should not error", async ({ page }) => {
    const errors = collectConsoleErrors(page);
    const response = await page.goto("./about.html");
    expect(response?.ok()).toBeTruthy();
    await expect(page.getByText("FashionHub", { exact: true })).toBeVisible();
    expect(errors).toEqual([]);
  });
});

function collectConsoleErrors(page: Page): string[] {
  const errors: string[] = [];
  page.on("console", (message) => {
    if (message.type() === "error") {
      errors.push(message.text());
    }
  });
  page.on("pageerror", (error) => {
    errors.push(error.message);
  });
  return errors;
}
