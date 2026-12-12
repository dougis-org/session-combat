import { execFile } from "node:child_process";
import { promises as fs } from "node:fs";
import os from "node:os";
import path from "node:path";
import { promisify } from "node:util";
import { MongoClient } from "mongodb";
import { test, expect } from "./fixtures";
import { registerUser, STRONG_PASSWORD } from "./helpers/actions";
import { createTestIdentity } from "./helpers/isolation";
import { makeBundle } from "../unit/lib/adventures/fixtures";

const execFileAsync = promisify(execFile);

// Unique per run, so cleanup matches only what this run created.
const RUN = Date.now().toString(36);
const SLUG = `e2e-guide-import-${RUN}`;
const NAME = `E2E Guide Import Adventure ${RUN}`;
const READ_ALOUD = "Synthetic read-aloud text.";
const DM_NOTES = "Synthetic DM notes.";
const HANDOUT = "Synthetic handout.";

test("E2E-1: imported adventure copies into a DM-only guide", async ({ page }, testInfo) => {
  test.setTimeout(90_000); // spawns the real CLI (tsx cold start) before driving the UI
  const uri = process.env.MONGODB_URI!;
  const dbName = process.env.MONGODB_DB!;
  const dir = await fs.mkdtemp(path.join(os.tmpdir(), "e2e-adv-"));
  const client = new MongoClient(uri);
  let campaignId: string | undefined;
  try {
    const bundle = makeBundle();
    bundle.slug = SLUG;
    bundle.name = NAME;
    bundle.encounters[0].monsters = [{ new: "test-ogre", count: 1 }];
    const file = path.join(dir, "adventure.json");
    await fs.writeFile(file, JSON.stringify(bundle));

    // Run the real CLI exactly as the owner would (tsx resolves the repo's path aliases).
    await execFileAsync("npx", ["tsx", "lib/scripts/importAdventure.ts", file, "--apply"], {
      cwd: process.cwd(),
      env: { ...process.env, MONGODB_URI: uri, MONGODB_DB: dbName },
    });

    const identity = createTestIdentity(testInfo);
    await registerUser(page, identity.email, STRONG_PASSWORD);

    await page.goto("/campaigns");
    const card = page.locator("div.bg-gray-800", { has: page.getByRole("heading", { name: NAME }) });
    await card.getByRole("button", { name: "Copy" }).click();
    // The catalog card is visible before the copy finishes, so poll the API for the new campaign.
    const listCampaigns = async () =>
      (await (await page.request.get("/api/campaigns")).json()) as { id: string; name: string }[];
    await expect.poll(async () => (await listCampaigns()).some((c) => c.name === NAME)).toBe(true);
    const campaign = (await listCampaigns()).find((c) => c.name === NAME);
    expect(campaign).toBeDefined();
    campaignId = campaign!.id;

    await page.goto(`/campaigns/${campaign!.id}/guide`);
    await expect(page.getByText(READ_ALOUD)).toBeVisible();
    await expect(page.getByText(DM_NOTES)).toBeVisible();
    await expect(page.getByText("DM only").first()).toBeVisible();
    await page.getByLabel("Chapter", { exact: true }).selectOption({ label: "The End" });
    await expect(page.getByText(HANDOUT)).toBeVisible();

    await page.goto(`/campaigns/${campaign!.id}`);
    await expect(page.getByText(NAME).first()).toBeVisible();
    const html = await page.content();
    for (const text of [READ_ALOUD, DM_NOTES, HANDOUT]) {
      expect(html).not.toContain(text);
    }
  } finally {
    await client.connect();
    const db = client.db(dbName);
    // Exact ownership match (global owner + this run's unique slug), never an id prefix.
    await db.collection("campaignTemplates").deleteMany({ userId: "GLOBAL", importedFrom: SLUG });
    await db.collection("monsterTemplates").deleteMany({ userId: "GLOBAL", importedFrom: SLUG });
    if (campaignId) {
      await db.collection("campaignGuides").deleteMany({ campaignId });
      await db.collection("campaigns").deleteMany({ id: campaignId });
    }
    await client.close();
    await fs.rm(dir, { recursive: true, force: true });
  }
});
