/**
 * @jest-environment node
 */
import { promises as fs } from "node:fs";
import os from "node:os";
import path from "node:path";
import { MongoClient } from "mongodb";
import { TEST_MONGO_CLIENT_OPTIONS } from "@/tests/shared/mongo";
import { registerTestUser } from "./helpers/users";
import { addCampaignMemberWithStatus } from "./helpers/campaigns";
import { runCli } from "@/lib/scripts/importAdventure";
import { makeBundle } from "@/tests/unit/lib/adventures/fixtures";

const SLUG = "itest-adventure";
const TEMPLATE_ID = `adv-${SLUG}`;
const LIB_GOBLIN = "itest-lib-goblin";

function bundleJson(): string {
  const b = makeBundle();
  b.slug = SLUG;
  b.name = "Integration Test Adventure";
  b.encounters[0].monsters[1] = { library: "Itest Goblin", count: 2 };
  return JSON.stringify(b);
}

function capture() {
  const out: string[] = [];
  const err: string[] = [];
  return { io: { out: (m: string) => out.push(m), err: (m: string) => err.push(m) }, text: () => [...out, ...err].join("\n") };
}

describe("adventure importer (integration)", () => {
  let client: MongoClient;
  let env: Record<string, string | undefined>;
  let dir: string;
  let file: string;
  const baseUrl = () => process.env.TEST_BASE_URL!;

  const db = () => client.db(process.env.MONGODB_DB);
  const dump = async () => ({
    templates: await db().collection("campaignTemplates").find({}).sort({ id: 1 }).toArray(),
    monsters: await db().collection("monsterTemplates").find({}).sort({ id: 1 }).toArray(),
    campaigns: await db().collection("campaigns").find({}).sort({ id: 1 }).toArray(),
  });
  async function cleanup() {
    await db().collection("campaignTemplates").deleteMany({ id: { $regex: `^adv-${SLUG}` } });
    await db().collection("monsterTemplates").deleteMany({ id: { $regex: `^cm-${SLUG}-` } });
    await db().collection("campaignTemplates").deleteMany({ id: "itest-bystander-template" });
  }

  beforeAll(async () => {
    client = new MongoClient(process.env.MONGODB_URI!, TEST_MONGO_CLIENT_OPTIONS);
    await client.connect();
    env = { MONGODB_URI: process.env.MONGODB_URI, MONGODB_DB: process.env.MONGODB_DB };
    dir = await fs.mkdtemp(path.join(os.tmpdir(), "adv-int-"));
    file = path.join(dir, "adventure.json");
    await fs.writeFile(file, bundleJson());
    await db().collection("monsterTemplates").updateOne(
      { id: LIB_GOBLIN, userId: "GLOBAL" },
      {
        $set: {
          id: LIB_GOBLIN, userId: "GLOBAL", isGlobal: true, name: "Itest Goblin", size: "small",
          type: "humanoid", ac: 15, hp: 7, maxHp: 7, speed: "30 ft.", challengeRating: 0.25,
          abilityScores: { strength: 8, dexterity: 14, constitution: 10, intelligence: 10, wisdom: 8, charisma: 8 },
          createdAt: new Date(), updatedAt: new Date(),
        },
      },
      { upsert: true },
    );
  }, 60000);

  beforeEach(cleanup);

  afterAll(async () => {
    await cleanup();
    await db().collection("monsterTemplates").deleteOne({ id: LIB_GOBLIN });
    await client.close();
    await fs.rm(dir, { recursive: true, force: true });
    const { closeDatabase } = await import("@/lib/db");
    await closeDatabase();
  });

  it("INT-1: dry run changes no documents", async () => {
    const before = await dump();
    const c = capture();
    expect(await runCli([file], env, c.io)).toBe(0);
    expect(c.text()).toMatch(/create/);
    expect(await dump()).toEqual(before);
  });

  it("INT-2: second apply is a no-op with unchanged timestamps", async () => {
    expect(await runCli([file, "--apply"], env, capture().io)).toBe(0);
    const first = await dump();
    const c = capture();
    const code2 = await runCli([file, "--apply"], env, c.io);
    if (code2 !== 0) throw new Error(c.text());
    expect(code2).toBe(0);
    expect(c.text()).toMatch(/unchanged/);
    expect(c.text()).not.toMatch(/\bcreate\b|\bupdate\b/);
    expect(await dump()).toEqual(first);
  });

  it("INT-3: bystander templates, monsters and campaigns are untouched", async () => {
    await db().collection("campaignTemplates").insertOne({
      id: "itest-bystander-template", userId: "GLOBAL", isGlobal: true, name: "Bystander",
      moduleName: "m", chapters: [], createdAt: new Date(), updatedAt: new Date(),
    });
    const before = await dump();
    expect(await runCli([file, "--apply"], env, capture().io)).toBe(0);
    const after = await dump();
    const stable = (d: typeof before) => ({
      templates: d.templates.filter((t) => !String(t.id).startsWith(`adv-${SLUG}`)),
      monsters: d.monsters.filter((m) => !String(m.id).startsWith(`cm-${SLUG}-`)),
      campaigns: d.campaigns,
    });
    expect(stable(after)).toEqual(stable(before));
    expect(after.templates.some((t) => t.id === TEMPLATE_ID)).toBe(true);
  });

  it("INT-4: name collision under another id aborts with no writes", async () => {
    await db().collection("campaignTemplates").insertOne({
      id: "itest-bystander-template", userId: "GLOBAL", isGlobal: true,
      name: "integration TEST adventure", moduleName: "m", chapters: [],
      createdAt: new Date(), updatedAt: new Date(),
    });
    const before = await dump();
    const c = capture();
    expect(await runCli([file, "--apply"], env, c.io)).toBe(1);
    expect(await dump()).toEqual(before);
  });

  it("INT-5: list read omits sections, by-id read returns them", async () => {
    expect(await runCli([file, "--apply"], env, capture().io)).toBe(0);
    const { loadGlobalCampaignTemplates, loadGlobalCampaignTemplateById } = await import(
      "@/lib/storage/campaignTemplateRepo"
    );
    const listed = (await loadGlobalCampaignTemplates()).find((t) => t.id === TEMPLATE_ID)!;
    expect(listed.chapters.every((c) => c.sections === undefined)).toBe(true);
    const byId = (await loadGlobalCampaignTemplateById(TEMPLATE_ID))!;
    expect(byId.chapters[0].sections).toHaveLength(2);
  });

  it("INT-6: copy creates a DM-only guide; player gets 404; campaign GET has no sections", async () => {
    expect(await runCli([file, "--apply"], env, capture().io)).toBe(0);
    const dm = await registerTestUser(baseUrl(), "adv-import-dm");
    const player = await registerTestUser(baseUrl(), "adv-import-player");

    const copy = await fetch(`${baseUrl()}/api/campaigns/global/${TEMPLATE_ID}/copy`, {
      method: "POST",
      headers: { Cookie: dm.cookie },
    });
    expect(copy.status).toBe(201);
    const campaign = (await copy.json()) as { id: string };

    const guide = await fetch(`${baseUrl()}/api/campaigns/${campaign.id}/guide`, { headers: { Cookie: dm.cookie } });
    expect(guide.status).toBe(200);
    const body = (await guide.json()) as { chapters: { sections: { text: string }[] }[] };
    expect(body.chapters.flatMap((c) => c.sections.map((s) => s.text))).toContain("Synthetic read-aloud text.");

    // The player is a real, accepted participant of the campaign, not a stranger.
    await addCampaignMemberWithStatus(baseUrl(), campaign.id, dm.cookie, player.userId, "active");
    const asPlayer = await fetch(`${baseUrl()}/api/campaigns/${campaign.id}/guide`, { headers: { Cookie: player.cookie } });
    expect(asPlayer.status).toBe(404);

    const got = await fetch(`${baseUrl()}/api/campaigns/${campaign.id}`, { headers: { Cookie: dm.cookie } });
    expect(got.status).toBe(200);
    expect(JSON.stringify(await got.json())).not.toContain("sections");

    await db().collection("campaignGuides").deleteMany({ campaignId: campaign.id });
    await db().collection("campaigns").deleteMany({ id: campaign.id });
  });
});
