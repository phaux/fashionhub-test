import { expect, test } from "@playwright/test";

test.describe("Login flow", () => {
  test("User can log in and log out", async ({ page }) => {
    // Make sure the environment variables are set
    expect(
      process.env.FHUB_USERNAME,
      "FHUB_USERNAME must be set",
    ).toBeDefined();
    expect(
      process.env.FHUB_PASSWORD,
      "FHUB_PASSWORD must be set",
    ).toBeDefined();

    // Navigate to the login page
    const response = await page.goto("./login.html");
    expect(response?.ok(), "Login page should load successfully").toBeTruthy();

    // Find the login form
    const form = await page.locator("form#loginForm");
    await expect(form, "Login form should be visible").toBeVisible();

    // Fill in the login form
    await form.getByPlaceholder("Username").fill(process.env.FHUB_USERNAME!);
    await form.getByPlaceholder("Password").fill(process.env.FHUB_PASSWORD!);

    // Submit the login form
    await form.locator("input[type='submit']").click();

    // Verify that the user is redirected to the account page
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

    // Log out the user
    await page.getByRole("button", { name: "Logout" }).click();

    // Verify that the user is redirected back to the login page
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
