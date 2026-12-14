import { test, expect } from "./fixtures";

// Logged-out visitors: no session cookie is ever set in these tests.
const ARTICLE = "/help/shared/help-system-overview";

test.describe("Help center (public)", () => {
  test("T30: /help and an article load without sign-in", async ({ page }) => {
    await page.goto("/help");
    await expect(page).toHaveURL(/\/help$/);
    await expect(page.getByRole("heading", { level: 1, name: "Help Center" })).toBeVisible();

    await page.goto(ARTICLE);
    await expect(page).toHaveURL(new RegExp(`${ARTICLE}$`));
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  });

  test("T31: search returns a result that opens the article", async ({ page }) => {
    await page.goto("/help");
    await page.getByRole("searchbox", { name: "Search help" }).fill("overview");
    const results = page.getByRole("list", { name: "Search results" });
    await expect(results).toBeVisible();
    await results.getByRole("link").first().click();
    await expect(page).toHaveURL(/\/help\/.+/);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  });

  test("T32: role switcher narrows the list", async ({ page }) => {
    await page.goto("/help");
    const player = page.getByRole("button", { name: "Player", exact: true });
    await player.click();
    await expect(player).toHaveAttribute("aria-pressed", "true");
    // Shared articles remain visible for every role.
    await expect(page.getByRole("main").getByRole("link", { name: "Help System Overview" })).toBeVisible();
    await page.getByRole("button", { name: "Dungeon Master" }).click();
    await expect(page.getByRole("button", { name: "Dungeon Master" })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
  });

  test("T33: mobile viewport has no horizontal scroll and the disclosure navigates", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 375, height: 800 });
    await page.goto(ARTICLE);
    const overflow = await page.evaluate(() => {
      const el = document.scrollingElement ?? document.documentElement;
      return el.scrollWidth > el.clientWidth;
    });
    expect(overflow).toBe(false);

    await page.getByText("Browse help articles").click();
    await page
      .locator("details")
      .getByRole("link", { name: "Help System Overview" })
      .click();
    await expect(page).toHaveURL(new RegExp(`${ARTICLE}$`));
  });
});
