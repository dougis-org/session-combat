import { test, expect } from "./fixtures";
import { registerTestUser } from "./helpers/actions";

test.describe("Help entry points (NavBar ? and UserMenu)", () => {
  test("T11: ? opens the help drawer and Escape returns focus to it", async ({ page }, testInfo) => {
    await registerTestUser(page, testInfo);
    await page.goto("/campaigns");

    const helpButton = page.getByTestId("help-button");
    await expect(helpButton).toBeVisible();
    await helpButton.click();
    await expect(page.getByRole("dialog")).toBeVisible();

    await page.keyboard.press("Escape");
    await expect(page.getByRole("dialog")).toBeHidden();
    await expect(helpButton).toBeFocused();
  });

  test("T12/T13: UserMenu > Send Feedback opens the feedback dialog and closing returns focus to the trigger", async ({
    page,
  }, testInfo) => {
    await registerTestUser(page, testInfo);
    await page.goto("/campaigns");

    const trigger = page.getByTestId("user-menu-trigger");
    await trigger.click();
    await page.getByTestId("feedback-button").click();

    const dialog = page.getByRole("dialog");
    await expect(dialog).toBeVisible();
    await expect(dialog.getByText("Send Feedback")).toBeVisible();
    await expect(page.getByRole("dialog")).toHaveCount(1);

    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();
    await expect(trigger).toBeFocused();
  });

  test("UserMenu > Help Center navigates to /help", async ({ page }, testInfo) => {
    await registerTestUser(page, testInfo);
    await page.goto("/campaigns");
    await page.getByTestId("user-menu-trigger").click();
    await page.getByTestId("help-center-link").click();
    await expect(page).toHaveURL(/\/help$/);
  });
});
