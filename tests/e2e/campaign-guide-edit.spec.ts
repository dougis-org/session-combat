import { test, expect } from "./fixtures";
import type { Page, TestInfo } from "@playwright/test";
import { registerTestUser, registerUser, randomStrongPassword } from "./helpers/actions";
import { createTestIdentity } from "./helpers/isolation";

interface SeededCampaign {
  id: string;
  chapter1Id: string;
  chapter2Id: string;
}

async function seedGuideCampaign(page: Page, testInfo: TestInfo): Promise<SeededCampaign> {
  const identity = await registerTestUser(page, testInfo);
  const res = await page.request.post("/api/campaigns", {
    data: {
      name: `Guide E2E ${identity.email.split("@")[0]}`,
      moduleName: "Synthetic Module",
      chapters: [
        {
          id: "ch-1",
          title: "Chapter One",
          order: 0,
          description: "Synthetic opening chapter.",
        },
        {
          id: "ch-2",
          title: "Chapter Two",
          order: 1,
          description: "Synthetic second chapter.",
        },
      ],
      currentChapterId: "ch-1",
    },
  });
  expect(res).toBeOK();
  const created = (await res.json()) as { id: string; chapters: Array<{ id: string }> };
  expect(created.id).toBeTruthy();
  expect(created.chapters).toHaveLength(2);

  return {
    id: created.id,
    chapter1Id: created.chapters[0].id,
    chapter2Id: created.chapters[1].id,
  };
}

test.beforeEach(async ({ page }) => {
  await page.context().clearCookies();
});

test.describe("Campaign Chapter Guide editing (real API)", () => {
  test("T28: author from scratch on empty chapter persists across reload with order and data-kind", async ({
    page,
  }, testInfo) => {
    const campaign = await seedGuideCampaign(page, testInfo);
    await page.goto(`/campaigns/${campaign.id}/guide`);
    await expect(page.getByRole("heading", { name: "Chapter One" })).toBeVisible();
    await expect(page.getByText("0 / 60 sections")).toBeVisible();

    // Add a Read aloud section
    await page.getByRole("button", { name: "Add section" }).click();
    await page.getByLabel("Kind").selectOption("read-aloud");
    await page.getByLabel("Title").fill("Opening Scene");
    await page.getByLabel("Text").fill("Lantern light flickers across the stone bridge.");
    await page.getByRole("button", { name: "Save" }).click();
    await expect(page.getByText("Lantern light flickers across the stone bridge.")).toBeVisible();
    await expect(page.getByText("1 / 60 sections")).toBeVisible();

    // Add a DM notes section
    await page.getByRole("button", { name: "Add section" }).click();
    await page.getByLabel("Kind").selectOption("dm-notes");
    await page.getByLabel("Title").fill("Hidden Detail");
    await page.getByLabel("Text").fill("A loose flagstone conceals a brass key.");
    await page.getByRole("button", { name: "Save" }).click();
    await expect(page.getByText("A loose flagstone conceals a brass key.")).toBeVisible();
    await expect(page.getByText("2 / 60 sections")).toBeVisible();

    // Reload and verify order + data-kind persisted on the real backend
    await page.reload();
    const sections = page.getByTestId("guide-section");
    await expect(sections).toHaveCount(2);
    await expect(sections.nth(0)).toHaveAttribute("data-kind", "read-aloud");
    await expect(sections.nth(0)).toContainText("Opening Scene");
    await expect(sections.nth(0)).toContainText("Lantern light flickers across the stone bridge.");
    await expect(sections.nth(1)).toHaveAttribute("data-kind", "dm-notes");
    await expect(sections.nth(1)).toContainText("Hidden Detail");
    await expect(sections.nth(1)).toContainText("A loose flagstone conceals a brass key.");
  });

  test("T29: edit, keyboard reorder, and modal delete persist and match GET /guide", async ({
    page,
  }, testInfo) => {
    const campaign = await seedGuideCampaign(page, testInfo);
    const seedRes = await page.request.put(
      `/api/campaigns/${campaign.id}/guide/${campaign.chapter1Id}`,
      {
        data: {
          sections: [
            { id: "sec-a", kind: "read-aloud", title: "First", text: "Alpha text." },
            { id: "sec-b", kind: "dm-notes", title: "Second", text: "Beta text." },
            { id: "sec-c", kind: "handout", title: "Third", text: "Gamma text." },
          ],
        },
      },
    );
    expect(seedRes).toBeOK();

    await page.goto(`/campaigns/${campaign.id}/guide`);
    const sections = page.getByTestId("guide-section");
    await expect(sections).toHaveCount(3);

    // Edit second section
    await sections.nth(1).getByRole("button", { name: "Edit" }).click();
    await page.getByLabel("Text").fill("Beta text updated.");
    await page.getByRole("button", { name: "Save" }).click();
    await expect(page.getByText("Beta text updated.")).toBeVisible();

    // Keyboard reorder: focus third section's Move up and press Enter
    const moveUpBtn = sections.nth(2).getByRole("button", { name: "Move up" });
    await moveUpBtn.focus();
    await page.keyboard.press("Enter");
    await expect(sections.nth(1)).toContainText("Gamma text.");
    await expect(sections.nth(2)).toContainText("Beta text updated.");

    // Modal delete: delete the first section ("First")
    await sections.nth(0).getByRole("button", { name: "Delete" }).click();
    const dialog = page.getByRole("dialog", { name: "Delete section?" });
    await expect(dialog).toBeVisible();
    await dialog.getByRole("button", { name: "Delete section" }).click();
    await expect(sections).toHaveCount(2);
    await expect(sections.nth(0)).toContainText("Gamma text.");
    await expect(sections.nth(1)).toContainText("Beta text updated.");

    // Reload and verify DOM + GET /api/campaigns/C/guide contract match
    await page.reload();
    await expect(sections).toHaveCount(2);
    await expect(sections.nth(0)).toContainText("Gamma text.");
    await expect(sections.nth(1)).toContainText("Beta text updated.");

    const guideRes = await page.request.get(`/api/campaigns/${campaign.id}/guide`);
    expect(guideRes).toBeOK();
    const guideData = (await guideRes.json()) as {
      chapters: Array<{ chapterId: string; sections: Array<{ id: string; text: string }> }>;
    };
    const ch1 = guideData.chapters.find((c) => c.chapterId === campaign.chapter1Id);
    expect(ch1?.sections.map((s) => ({ id: s.id, text: s.text }))).toEqual([
      { id: "sec-c", text: "Gamma text." },
      { id: "sec-b", text: "Beta text updated." },
    ]);
  });

  test("T30: dirty chapter-change guard prompts and clean open editor switches with no dialog", async ({
    page,
  }, testInfo) => {
    const campaign = await seedGuideCampaign(page, testInfo);
    await page.goto(`/campaigns/${campaign.id}/guide`);
    await expect(page.getByRole("heading", { name: "Chapter One" })).toBeVisible();

    // Clean open editor switches chapters immediately without a dialog
    await page.getByRole("button", { name: "Add section" }).click();
    await page.getByRole("button", { name: "Next chapter" }).click();
    await expect(page.getByRole("dialog")).toHaveCount(0);
    await expect(page.getByRole("heading", { name: "Chapter Two" })).toBeVisible();

    // Dirty editor prompts; Keep editing preserves draft and chapter
    await page.getByRole("button", { name: "Add section" }).click();
    await page.getByLabel("Text").fill("Unsaved chapter two draft");
    await page.getByRole("button", { name: "Previous chapter" }).click();

    const dialog = page.getByRole("dialog", { name: "Discard unsaved changes?" });
    await expect(dialog).toBeVisible();
    await dialog.getByRole("button", { name: "Keep editing" }).click();
    await expect(dialog).toHaveCount(0);
    await expect(page.getByRole("heading", { name: "Chapter Two" })).toBeVisible();
    await expect(page.getByLabel("Text")).toHaveValue("Unsaved chapter two draft");

    // Choosing Discard changes switches chapter and leaves server unchanged
    await page.getByRole("button", { name: "Previous chapter" }).click();
    await expect(dialog).toBeVisible();
    await dialog.getByRole("button", { name: "Discard changes" }).click();
    await expect(page.getByRole("heading", { name: "Chapter One" })).toBeVisible();

    const guideRes = await page.request.get(`/api/campaigns/${campaign.id}/guide`);
    expect(guideRes).toBeOK();
    const guideData = (await guideRes.json()) as { chapters: unknown[] };
    expect(guideData.chapters).toEqual([]);
  });

  test("T31: beforeunload fires while dirty and does not fire after Save or Cancel", async ({
    page,
  }, testInfo) => {
    const campaign = await seedGuideCampaign(page, testInfo);
    await page.goto(`/campaigns/${campaign.id}/guide`);
    await expect(page.getByRole("heading", { name: "Chapter One" })).toBeVisible();

    let beforeUnloadCount = 0;
    page.on("dialog", async (dialog) => {
      if (dialog.type() === "beforeunload") {
        beforeUnloadCount += 1;
        await dialog.dismiss();
      }
    });

    // Type unsaved text with real keyboard input so user activation is set for beforeunload
    await page.getByRole("button", { name: "Add section" }).click();
    const textArea = page.getByLabel("Text");
    await textArea.click();
    await textArea.pressSequentially("Draft guarded by beforeunload");

    // Trigger top-level navigation -> beforeunload fires and is dismissed, keeping us on the page
    const dialogPromise = page.waitForEvent("dialog", (d) => d.type() === "beforeunload");
    await page.evaluate(() => {
      // eslint-disable-next-line @next/next/no-location-assign-relative-destination
      window.location.assign(`${window.location.origin}/campaigns`);
    });
    await dialogPromise;
    expect(beforeUnloadCount).toBe(1);
    await expect(textArea).toHaveValue("Draft guarded by beforeunload");

    // Save the section -> wait for editor to unmount, then navigate without beforeunload
    await page.getByRole("button", { name: "Save" }).click();
    await expect(page.getByTestId("section-editor")).toHaveCount(0);
    await expect(page.getByText("Draft guarded by beforeunload")).toBeVisible();

    beforeUnloadCount = 0;
    await page.goto("/campaigns");
    expect(beforeUnloadCount).toBe(0);

    // Return to guide, make editor dirty, then Cancel + Discard -> navigating should not trigger beforeunload
    await page.goto(`/campaigns/${campaign.id}/guide`);
    await expect(page.getByText("Draft guarded by beforeunload")).toBeVisible();
    await page.getByRole("button", { name: "Add section" }).click();
    await page.getByLabel("Text").fill("Dirty draft to be discarded");
    await page.getByRole("button", { name: "Cancel" }).click();
    await page.getByRole("button", { name: "Discard changes" }).click();
    await expect(page.getByTestId("section-editor")).toHaveCount(0);
    await page.goto("/campaigns");
    expect(beforeUnloadCount).toBe(0);
  });

  test("T32: editing a saved read-aloud section and clicking Push to players sends the updated text", async ({
    page,
  }, testInfo) => {
    const campaign = await seedGuideCampaign(page, testInfo);
    const seedRes = await page.request.put(
      `/api/campaigns/${campaign.id}/guide/${campaign.chapter1Id}`,
      {
        data: {
          sections: [
            {
              id: "sec-read",
              kind: "read-aloud",
              title: "Gatehouse",
              text: "Original gatehouse narration.",
            },
          ],
        },
      },
    );
    expect(seedRes).toBeOK();

    await page.goto(`/campaigns/${campaign.id}/guide`);
    const section = page.getByTestId("guide-section").first();
    await expect(section).toContainText("Original gatehouse narration.");

    await section.getByRole("button", { name: "Edit" }).click();
    await page.getByLabel("Text").fill("Updated gatehouse narration for players.");
    await page.getByRole("button", { name: "Save" }).click();
    await expect(section).toContainText("Updated gatehouse narration for players.");

    await section.getByRole("button", { name: "Push to players" }).click();
    await expect(section.getByRole("button", { name: /Sent|Resend/ })).toBeVisible();

    const messagesRes = await page.request.get(`/api/campaigns/${campaign.id}/messages`);
    expect(messagesRes).toBeOK();
    const { messages } = (await messagesRes.json()) as {
      messages: Array<{ kind?: string; text?: string }>;
    };
    expect(
      messages.some(
        (m) => m.kind === "scene" && m.text === "Updated gatehouse narration for players.",
      ),
    ).toBe(true);
  });

  test("T33: client 5001-char validation blocks PUT; real server 404 Chapter not found keeps draft", async ({
    page,
  }, testInfo) => {
    const campaign = await seedGuideCampaign(page, testInfo);
    await page.goto(`/campaigns/${campaign.id}/guide`);
    await expect(page.getByRole("heading", { name: "Chapter One" })).toBeVisible();

    // Track PUT requests to /api/campaigns/*/guide/*
    let guidePutCount = 0;
    page.on("request", (req) => {
      if (req.method() === "PUT" && req.url().includes(`/api/campaigns/${campaign.id}/guide/`)) {
        guidePutCount += 1;
      }
    });

    // Switch to Chapter Two, enter 5001 chars -> red counter + alert, no PUT sent
    await page.getByRole("button", { name: "Next chapter" }).click();
    await expect(page.getByRole("heading", { name: "Chapter Two" })).toBeVisible();

    await page.getByRole("button", { name: "Add section" }).click();
    const editor = page.getByTestId("section-editor");
    const overText = "a".repeat(5001);
    await editor.getByLabel("Text").fill(overText);
    const counter = editor.getByText("5001 / 5000");
    await expect(counter).toBeVisible();
    await expect(counter).toHaveClass(/text-red-/);
    await expect(editor.getByRole("alert")).toContainText("Text must be at most 5000 characters.");

    await editor.getByRole("button", { name: "Save" }).click();
    expect(guidePutCount).toBe(0);

    // Replace with valid text, then delete Chapter Two on the server via PATCH
    await editor.getByLabel("Text").fill("Draft for removed chapter");
    const patchRes = await page.request.patch(`/api/campaigns/${campaign.id}`, {
      data: {
        chapters: [
          {
            id: campaign.chapter1Id,
            title: "Chapter One",
            order: 0,
            description: "Synthetic opening chapter.",
          },
        ],
      },
    });
    expect(patchRes).toBeOK();

    // Attempt Save -> real server returns 404 "Chapter not found", draft preserved
    await editor.getByRole("button", { name: "Save" }).click();
    await expect(editor.getByRole("alert")).toContainText("Chapter not found");
    await expect(editor.getByLabel("Text")).toHaveValue("Draft for removed chapter");
    expect(guidePutCount).toBe(1);
  });

  test("T34: active non-DM player navigating to /campaigns/C/guide is redirected to /campaigns/C", async ({
    page,
    browser,
  }, testInfo) => {
    const campaign = await seedGuideCampaign(page, testInfo);

    // Register a second user in an isolated browser context
    const playerContext = await browser.newContext();
    const playerPage = await playerContext.newPage();
    try {
      const playerIdentity = createTestIdentity(testInfo);
      const playerEmail = `player-${playerIdentity.email}`;
      await registerUser(playerPage, playerEmail, randomStrongPassword());

      const meRes = await playerPage.request.get("/api/auth/me");
      expect(meRes).toBeOK();
      const me = (await meRes.json()) as { userId?: string; id?: string };
      const playerUserId = me.userId ?? me.id;
      expect(playerUserId).toBeTruthy();

      // DM invites player; player accepts
      const inviteRes = await page.request.post(`/api/campaigns/${campaign.id}/members`, {
        data: { userId: playerUserId },
      });
      expect(inviteRes.status()).toBe(201);

      const acceptRes = await playerPage.request.patch(
        `/api/campaigns/${campaign.id}/members/me`,
        { data: { action: "accept" } },
      );
      expect(acceptRes).toBeOK();

      // Player navigates to /campaigns/C/guide -> redirected to /campaigns/C
      await playerPage.goto(`/campaigns/${campaign.id}/guide`);
      await playerPage.waitForURL(
        (url) => url.pathname === `/campaigns/${campaign.id}`,
        { timeout: 15000 },
      );
      await expect(playerPage.getByTestId("guide-section")).toHaveCount(0);
    } finally {
      await playerContext.close();
    }
  });
});
