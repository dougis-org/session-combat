/**
 * @jest-environment node
 */
import { randomUUID } from "crypto";
import { connectToDatabase, closeDatabase, getDatabase } from "@/lib/db";
import { GLOBAL_USER_ID } from "@/lib/constants";
import { saveCampaignGuide } from "@/lib/storage/campaignGuideRepo";
import { saveCampaignTemplate } from "@/lib/storage/campaignTemplateRepo";
import { registerTestUser } from "../helpers/users";
import {
  addCampaignMemberWithStatus,
  createTestCampaign,
} from "../helpers/campaigns";
import type { Campaign, CampaignGuideChapter, CampaignTemplate } from "@/lib/types";

interface UserCtx {
  cookie: string;
  userId: string;
  username: string;
}

const GUIDE_URL = (campaignId: string) =>
  `${process.env.TEST_BASE_URL}/api/campaigns/${encodeURIComponent(campaignId)}/guide`;

describe("GET /api/campaigns/[id]/guide integration", () => {
  let dm: UserCtx;
  let activePlayer: UserCtx;
  let invitedUser: UserCtx;
  let declinedUser: UserCtx;
  let removedUser: UserCtx;
  let outsider: UserCtx;

  let campaignWithGuide: Campaign;
  let campaignWithoutGuide: Campaign;
  const seededTemplateIds: string[] = [];

  const SECRET_TEXT = "DM-only guide note that must never leak";

  beforeAll(async () => {
    if (!process.env.MONGODB_URI) throw new Error("MONGODB_URI not set");
    if (!process.env.TEST_BASE_URL) throw new Error("TEST_BASE_URL not set");

    await connectToDatabase();

    const baseUrl = process.env.TEST_BASE_URL;
    dm = await registerTestUser(baseUrl, "guide-dm");
    activePlayer = await registerTestUser(baseUrl, "guide-player");
    invitedUser = await registerTestUser(baseUrl, "guide-invited");
    declinedUser = await registerTestUser(baseUrl, "guide-declined");
    removedUser = await registerTestUser(baseUrl, "guide-removed");
    outsider = await registerTestUser(baseUrl, "guide-outsider");

    campaignWithGuide = await createTestCampaign(baseUrl, dm.cookie, {
      name: "Guide Access Campaign",
      chapters: [
        { id: "ch-a", title: "Chapter A", order: 0 },
        { id: "ch-b", title: "Chapter B", order: 1 },
      ],
    });

    await addCampaignMemberWithStatus(baseUrl, campaignWithGuide.id, dm.cookie, activePlayer.userId, "active");
    await addCampaignMemberWithStatus(baseUrl, campaignWithGuide.id, dm.cookie, invitedUser.userId, "invited");
    await addCampaignMemberWithStatus(baseUrl, campaignWithGuide.id, dm.cookie, declinedUser.userId, "declined");
    await addCampaignMemberWithStatus(baseUrl, campaignWithGuide.id, dm.cookie, removedUser.userId, "removed");

    const now = new Date();
    await saveCampaignGuide({
      id: randomUUID(),
      campaignId: campaignWithGuide.id,
      chapters: [
        {
          chapterId: campaignWithGuide.chapters[0].id,
          sections: [
            { kind: "read-aloud", title: "Opening", text: "Lanterns flicker." },
            { kind: "dm-notes", text: SECRET_TEXT },
          ],
        },
        {
          chapterId: campaignWithGuide.chapters[1].id,
          sections: [
            { kind: "handout", title: "Note", text: "Follow the river." },
          ],
        },
      ],
      createdAt: now,
      updatedAt: now,
    });

    campaignWithoutGuide = await createTestCampaign(baseUrl, dm.cookie, {
      name: "Campaign Without Guide",
    });
  }, 60000);

  afterAll(async () => {
    const db = await getDatabase();
    if (seededTemplateIds.length > 0) {
      await db
        .collection("campaignTemplates")
        .deleteMany({ id: { $in: seededTemplateIds } });
    }
    await closeDatabase();
  });

  it("T3.1 & T3.2: rejects unauthenticated callers with 401 and all non-DM callers with strict 404", async () => {
    const unauthRes = await fetch(GUIDE_URL(campaignWithGuide.id));
    expect(unauthRes.status).toBe(401);

    const nonDmCases: Array<[string, UserCtx]> = [
      ["non-member", outsider],
      ["invited member", invitedUser],
      ["declined member", declinedUser],
      ["removed member", removedUser],
      ["active player", activePlayer],
    ];

    for (const [, user] of nonDmCases) {
      const res = await fetch(GUIDE_URL(campaignWithGuide.id), {
        headers: { Cookie: user.cookie },
      });
      expect(res.status).toBe(404);
      const rawBody = await res.text();
      expect(rawBody).not.toContain(SECRET_TEXT);
      expect(JSON.parse(rawBody)).toEqual({ error: "Campaign not found" });
    }
  });

  it("T3.3: returns guide chapters and sections in stored order for active DM", async () => {
    const res = await fetch(GUIDE_URL(campaignWithGuide.id), {
      headers: { Cookie: dm.cookie },
    });
    expect(res.status).toBe(200);
    const body = (await res.json()) as { chapters: CampaignGuideChapter[] };
    expect(body.chapters).toEqual([
      {
        chapterId: campaignWithGuide.chapters[0].id,
        sections: [
          { kind: "read-aloud", title: "Opening", text: "Lanterns flicker." },
          { kind: "dm-notes", text: SECRET_TEXT },
        ],
      },
      {
        chapterId: campaignWithGuide.chapters[1].id,
        sections: [
          { kind: "handout", title: "Note", text: "Follow the river." },
        ],
      },
    ]);
  });

  it("T3.4: returns 200 { chapters: [] } when no guide exists", async () => {
    const res = await fetch(GUIDE_URL(campaignWithoutGuide.id), {
      headers: { Cookie: dm.cookie },
    });
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ chapters: [] });
  });

  it("T3.5: omits orphaned guide entries after a chapter is deleted via PATCH", async () => {
    const baseUrl = process.env.TEST_BASE_URL!;
    const campaign = await createTestCampaign(baseUrl, dm.cookie, {
      name: "Orphan Filter Campaign",
      chapters: [
        { id: "keep-1", title: "Keep", order: 0 },
        { id: "drop-2", title: "Drop", order: 1 },
      ],
    });

    const keepId = campaign.chapters[0].id;
    const dropId = campaign.chapters[1].id;
    const now = new Date();
    await saveCampaignGuide({
      id: randomUUID(),
      campaignId: campaign.id,
      chapters: [
        { chapterId: keepId, sections: [{ kind: "read-aloud", text: "Still here." }] },
        { chapterId: dropId, sections: [{ kind: "dm-notes", text: "Removed chapter note." }] },
      ],
      createdAt: now,
      updatedAt: now,
    });

    const patchRes = await fetch(`${baseUrl}/api/campaigns/${encodeURIComponent(campaign.id)}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json", Cookie: dm.cookie },
      body: JSON.stringify({ chapters: [campaign.chapters[0]] }),
    });
    expect(patchRes.status).toBe(200);

    const guideRes = await fetch(GUIDE_URL(campaign.id), {
      headers: { Cookie: dm.cookie },
    });
    expect(guideRes.status).toBe(200);
    expect(await guideRes.json()).toEqual({
      chapters: [
        { chapterId: keepId, sections: [{ kind: "read-aloud", text: "Still here." }] },
      ],
    });
  });

  it("T2.3 & T3.6: global list omits sections, copy splits them into campaignGuides, and campaign GET/list never contain sections", async () => {
    const baseUrl = process.env.TEST_BASE_URL!;
    const templateId = randomUUID();
    seededTemplateIds.push(templateId);

    const now = new Date();
    const template: CampaignTemplate = {
      id: templateId,
      userId: GLOBAL_USER_ID,
      isGlobal: true,
      name: "Guide Copy E2E Template",
      moduleName: "Synthetic Module",
      chapters: [
        {
          id: "tpl-ch-1",
          title: "Arrival",
          order: 0,
          sections: [
            { kind: "read-aloud", title: "The Gate", text: "Iron gates groan." },
            { kind: "dm-notes", text: "Two guards watch from above." },
          ],
        },
        {
          id: "tpl-ch-2",
          title: "Quiet Road",
          order: 1,
        },
      ],
      createdAt: now,
      updatedAt: now,
    };
    await saveCampaignTemplate(template);

    // T2.3: GET /api/campaigns/global omits chapters.sections
    const globalListRes = await fetch(`${baseUrl}/api/campaigns/global`, {
      headers: { Cookie: dm.cookie },
    });
    expect(globalListRes.status).toBe(200);
    const globalList = (await globalListRes.json()) as CampaignTemplate[];
    const listedTemplate = globalList.find((t) => t.id === templateId);
    expect(listedTemplate).toBeDefined();
    for (const ch of listedTemplate!.chapters) {
      expect(ch).not.toHaveProperty("sections");
    }

    // Copy template
    const copyRes = await fetch(
      `${baseUrl}/api/campaigns/global/${encodeURIComponent(templateId)}/copy`,
      {
        method: "POST",
        headers: { Cookie: dm.cookie },
      },
    );
    expect(copyRes.status).toBe(201);
    const copied = (await copyRes.json()) as Campaign;

    // T3.6: Neither GET /api/campaigns/[id] nor GET /api/campaigns contains "sections"
    const getOneRes = await fetch(
      `${baseUrl}/api/campaigns/${encodeURIComponent(copied.id)}`,
      { headers: { Cookie: dm.cookie } },
    );
    expect(getOneRes.status).toBe(200);
    const getOneText = await getOneRes.text();
    expect(getOneText).not.toContain('"sections"');

    const listRes = await fetch(`${baseUrl}/api/campaigns`, {
      headers: { Cookie: dm.cookie },
    });
    expect(listRes.status).toBe(200);
    const listText = await listRes.text();
    expect(listText).not.toContain('"sections"');

    // Guide route returns the sections keyed by the newly generated chapter UUID
    const guideRes = await fetch(GUIDE_URL(copied.id), {
      headers: { Cookie: dm.cookie },
    });
    expect(guideRes.status).toBe(200);
    expect(await guideRes.json()).toEqual({
      chapters: [
        {
          chapterId: copied.chapters[0].id,
          sections: [
            { kind: "read-aloud", title: "The Gate", text: "Iron gates groan." },
            { kind: "dm-notes", text: "Two guards watch from above." },
          ],
        },
      ],
    });
  });
});
