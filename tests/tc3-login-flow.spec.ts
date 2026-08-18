import { expect, test } from "@playwright/test";

test.describe("Login flow", () => {
  test("User can log in and log out", async ({ page }) => {
    await test.step("Make sure the environment variables are set", () => {
      expect(
        process.env.FHUB_USERNAME,
        "FHUB_USERNAME must be set",
      ).toBeDefined();
      expect(
        process.env.FHUB_PASSWORD,
        "FHUB_PASSWORD must be set",
      ).toBeDefined();
    });

    await test.step("Navigate to the login page", async () => {
      const response = await page.goto("./login.html");
      expect(
        response?.ok(),
        "Login page should load successfully",
      ).toBeTruthy();
    });

    const form = await test.step("Find the login form", async () => {
      const form = page.locator("form#loginForm");
      await expect(form, "Login form should be visible").toBeVisible();
      return form;
    });

    await test.step("Fill in the login form", async () => {
      await form.getByPlaceholder("Username").fill(process.env.FHUB_USERNAME!);
      await form.getByPlaceholder("Password").fill(process.env.FHUB_PASSWORD!);
    });

    await test.step("Submit the login form", async () => {
      await form.locator("input[type='submit']").click();
    });

    await test.step("Verify that the user is redirected to the account page", async () => {
      await expect(page, "Should redirect to account page").toHaveURL(
        /account\.html$/,
      );
      await expect(
        page.getByText(`Welcome, ${process.env.FHUB_USERNAME}!`),
        "Should display welcome message to the user",
      ).toBeVisible();
      await expect
        .poll(
          async () =>
            await page.evaluate(() => localStorage.getItem("isLoggedIn")),
          "isLoggedIn should be set in localStorage",
        )
        .toBe("true");
    });

    await test.step("Log out the user", async () => {
      await page.getByRole("button", { name: "Logout" }).click();
    });

    await test.step("Verify that the user is redirected back to the login page", async () => {
      await expect(page, "Should redirect to login page").toHaveURL(
        /login\.html$/,
      );
      await expect
        .poll(
          async () =>
            await page.evaluate(() => localStorage.getItem("isLoggedIn")),
          "isLoggedIn should be removed from localStorage",
        )
        .toBeNull();
    });
  });
});
