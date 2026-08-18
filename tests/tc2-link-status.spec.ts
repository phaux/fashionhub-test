import { expect, test } from "@playwright/test";

test.describe("Link status codes", () => {
  test("Home page links should return ok status", async ({ page }) => {
    // Visit the home page
    const response = await page.goto("./");
    expect(response?.ok()).toBeTruthy();

    // Get all same-origin links on the page
    const hrefs = new Set(
      await page
        .locator("a[href]")
        .evaluateAll((anchors: HTMLAnchorElement[]) =>
          anchors
            .map((anchor) => new URL(anchor.href, anchor.baseURI))
            .filter(
              (url) =>
                // Must be same origin
                url.protocol === location.protocol &&
                url.host === location.host &&
                // Must not be the same page
                url.pathname !== location.pathname,
            )
            .map((url) => url.toString()),
        ),
    );

    expect(hrefs.size, "No links found on the page").toBeGreaterThan(0);

    // Visit each link and check the status code
    for (const href of hrefs) {
      const targetResponse = await page.goto(href, {
        waitUntil: "domcontentloaded",
      });
      const status = targetResponse?.status();
      expect(
        status != null && status >= 200 && status < 400,
        `Expected ${href} to return 2xx or 3xx, got ${status}`,
      ).toBeTruthy();
    }
  });
});
