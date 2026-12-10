import { test, expect } from "./fixtures";
import { dismissInitiativeModal, registerTestUser } from "./helpers/actions";
import { CONDITION_IMMUNE_MONSTER } from "./helpers/monsterFixtures";
import type { Page } from "@playwright/test";

test.describe("Combat flows - condition immunity chips", () => {
  test.beforeEach(async ({ page }) => {
    await page.context().clearCookies();
  });

  async function addImmuneMonsterToCombat(page: Page) {
    await page.route("**/api/monsters", async (route) => {
      if (route.request().method() === "GET") {
        await route.fulfill({
          status: 200,
          contentType: "application/json",
          body: JSON.stringify([CONDITION_IMMUNE_MONSTER]),
        });
      } else {
        await route.continue();
      }
    });

    await page.goto("/combat");
    await page.getByRole("button", { name: "+ Add Enemy" }).first().click();
    await expect(page.getByText("Iron Golem")).toBeVisible({ timeout: 10000 });
    await page.getByRole("button", { name: "Add Iron Golem to encounter" }).click();
    await page.locator('[data-testid="start-combat-quick"]').waitFor({ state: "visible", timeout: 10000 });
    await page.locator('[data-testid="start-combat-quick"]').click();
    await page.waitForSelector('[data-testid="initiative-order"]', { timeout: 15000 });
    await dismissInitiativeModal(page);
  }

  test("monster condition immunities render as chips on its card", async ({ page }, testInfo) => {
    await registerTestUser(page, testInfo);
    await addImmuneMonsterToCombat(page);

    const chips = page.locator('[data-testid="condition-immunity-chip"]');
    await expect(chips).toHaveCount(2);
    await expect(chips.nth(0)).toContainText("poisoned");
    await expect(chips.nth(1)).toContainText("charmed");
  });

  test("adding an immune condition is applied with no warning", async ({ page }, testInfo) => {
    await registerTestUser(page, testInfo);
    await addImmuneMonsterToCombat(page);
    const dialogs: string[] = [];
    page.on("dialog", (d) => {
      dialogs.push(d.message());
      void d.dismiss();
    });

    await page.getByRole("button", { name: "Add Condition" }).first().click();
    await page.getByTestId("condition-name-input").fill("poisoned");
    await page.getByTestId("condition-form-add").click();

    await expect(page.getByTestId("condition-name-input")).toBeHidden();
    // The applied condition appears in the conditions list, separate from the immunity chip.
    await page.getByRole("button", { name: /Conditions \(1\)/ }).click();
    await expect(
      page.locator("div.bg-gray-700 > div > span").filter({ hasText: /^poisoned$/ })
    ).toBeVisible();
    await expect(page.locator('[data-testid="condition-immunity-chip"]')).toHaveCount(2);
    // Next's route announcer is the only role=alert element; a warning would add another.
    await expect(page.locator('[role="alert"]:not(next-route-announcer *)')).toHaveCount(0);
    expect(dialogs).toEqual([]);
  });
});
