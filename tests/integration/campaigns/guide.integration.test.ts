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

const baseUrl = () => process.env.TEST_BASE_URL!;
const guideUrl = (campaignId: string) =>
  `${baseUrl()}/api/campaigns/${encodeURIComponent(campaignId)}/guide`;

describe("GET /api/campaigns/[id]/guide integration", () => {
  const users: Record<string, UserCtx> = {};
  let campaignWithGuide: Campaign;
  let campaignWithoutGuide: Campaign;
  const seededTemplateIds: string[] = [];
  const DM_ONLY_NOTE = "DM-only guide note that must never leak";

  beforeAll(async () => {
    await connectToDatabase();

    const roles = ["dm", "player", "invited", "declined", "removed", "outsider"];
    const registered = await Promise.all(
      roles.map((r) => registerTestUser(baseUrl(), `guide-${r}`)),
    );
    roles.forEach((r, idx) => {
      users[r] = registered[idx];
    });

    campaignWithGuide = await createTestCampaign(baseUrl(), users.dm.cookie, {
      name: "Guide Access Campaign",
      chapters: [
        { id: "ch-a", title: "Chapter A", order: 0 },
        { id: "ch-b", title: "Chapter B", order: 1 },
      ],
    });

    await Promise.all([
      addCampaignMemberWithStatus(baseUrl(), campaignWithGuide.id, users.dm.cookie, users.player.userId, "active"),
      addCampaignMemberWithStatus(baseUrl(), campaignWithGuide.id, users.dm.cookie, users.invited.userId, "invited"),
      addCampaignMemberWithStatus(baseUrl(), campaignWithGuide.id, users.dm.cookie, users.declined.userId, "declined"),
      addCampaignMemberWithStatus(baseUrl(), campaignWithGuide.id, users.dm.cookie, users.removed.userId, "removed"),
    ]);

    const now = new Date();
    await saveCampaignGuide({
      id: randomUUID(),
      campaignId: campaignWithGuide.id,
      chapters: [
        {
          chapterId: campaignWithGuide.chapters[0].id,
          sections: [
            { id: "sec-1", kind: "read-aloud", title: "Opening", text: "Lanterns flicker." },
            { id: "sec-2", kind: "dm-notes", text: DM_ONLY_NOTE },
          ],
        },
        {
          chapterId: campaignWithGuide.chapters[1].id,
          sections: [
            { id: "sec-3", kind: "handout", title: "Note", text: "Follow the river." },
          ],
        },
      ],
      createdAt: now,
      updatedAt: now,
    });

    campaignWithoutGuide = await createTestCampaign(baseUrl(), users.dm.cookie, {
      name: "Campaign Without Guide",
    });
  }, 60000);

  afterAll(async () => {
    const db = await getDatabase();
    await db
      .collection("campaignTemplates")
      .deleteMany({ id: { $in: seededTemplateIds } });
    await closeDatabase();
  });

  it("T3.1: rejects unauthenticated callers with 401", async () => {
    const res = await fetch(guideUrl(campaignWithGuide.id));
    expect(res.status).toBe(401);
  });

  it.each(["outsider", "invited", "declined", "removed", "player"])(
    "T3.1 & T3.2: rejects %s with strict 404 and zero leaked guide metadata",
    async (roleKey) => {
      const res = await fetch(guideUrl(campaignWithGuide.id), {
        headers: { Cookie: users[roleKey].cookie },
      });
      expect(res.status).toBe(404);
      const rawBody = await res.text();
      expect(rawBody).not.toContain(DM_ONLY_NOTE);
      expect(JSON.parse(rawBody)).toEqual({ error: "Campaign not found" });
    },
  );

  it("T3.3: returns guide chapters and sections in stored order for active DM", async () => {
    const res = await fetch(guideUrl(campaignWithGuide.id), {
      headers: { Cookie: users.dm.cookie },
    });
    expect(res.status).toBe(200);
    const body = (await res.json()) as { chapters: CampaignGuideChapter[] };
    expect(body.chapters).toEqual([
      {
        chapterId: campaignWithGuide.chapters[0].id,
        sections: [
          { id: "sec-1", kind: "read-aloud", title: "Opening", text: "Lanterns flicker." },
          { id: "sec-2", kind: "dm-notes", text: DM_ONLY_NOTE },
        ],
      },
      {
        chapterId: campaignWithGuide.chapters[1].id,
        sections: [
          { id: "sec-3", kind: "handout", title: "Note", text: "Follow the river." },
        ],
      },
    ]);
  });

  it("T3.4: returns 200 { chapters: [] } when no guide exists", async () => {
    const res = await fetch(guideUrl(campaignWithoutGuide.id), {
      headers: { Cookie: users.dm.cookie },
    });
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ chapters: [] });
  });

  it("T3.5: omits orphaned guide entries after a chapter is deleted via PATCH", async () => {
    const campaign = await createTestCampaign(baseUrl(), users.dm.cookie, {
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
        { chapterId: keepId, sections: [{ id: "s-keep", kind: "read-aloud", text: "Still here." }] },
        { chapterId: dropId, sections: [{ id: "s-drop", kind: "dm-notes", text: "Removed chapter note." }] },
      ],
      createdAt: now,
      updatedAt: now,
    });

    const patchRes = await fetch(`${baseUrl()}/api/campaigns/${encodeURIComponent(campaign.id)}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json", Cookie: users.dm.cookie },
      body: JSON.stringify({ chapters: [campaign.chapters[0]] }),
    });
    expect(patchRes.status).toBe(200);

    const guideRes = await fetch(guideUrl(campaign.id), {
      headers: { Cookie: users.dm.cookie },
    });
    expect(guideRes.status).toBe(200);
    expect(await guideRes.json()).toEqual({
      chapters: [
        { chapterId: keepId, sections: [{ id: "s-keep", kind: "read-aloud", text: "Still here." }] },
      ],
    });
  });

  it("T2.3 & T3.6: global list omits sections, copy splits them into campaignGuides, and campaign GET/list never contain sections", async () => {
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
            { id: "s-gate", kind: "read-aloud", title: "The Gate", text: "Iron gates groan." },
            { id: "s-guard", kind: "dm-notes", text: "Two guards watch from above." },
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

    const globalListRes = await fetch(`${baseUrl()}/api/campaigns/global`, {
      headers: { Cookie: users.dm.cookie },
    });
    expect(globalListRes.status).toBe(200);
    const globalList = (await globalListRes.json()) as CampaignTemplate[];
    const listedTemplate = globalList.find((t) => t.id === templateId)!;
    expect(listedTemplate.chapters.every((ch) => !("sections" in ch))).toBe(true);

    const copyRes = await fetch(
      `${baseUrl()}/api/campaigns/global/${encodeURIComponent(templateId)}/copy`,
      { method: "POST", headers: { Cookie: users.dm.cookie } },
    );
    expect(copyRes.status).toBe(201);
    const copied = (await copyRes.json()) as Campaign;

    const getOneRes = await fetch(
      `${baseUrl()}/api/campaigns/${encodeURIComponent(copied.id)}`,
      { headers: { Cookie: users.dm.cookie } },
    );
    expect(getOneRes.status).toBe(200);
    expect(await getOneRes.text()).not.toContain('"sections"');

    const listRes = await fetch(`${baseUrl()}/api/campaigns`, {
      headers: { Cookie: users.dm.cookie },
    });
    expect(listRes.status).toBe(200);
    expect(await listRes.text()).not.toContain('"sections"');

    const guideRes = await fetch(guideUrl(copied.id), {
      headers: { Cookie: users.dm.cookie },
    });
    expect(guideRes.status).toBe(200);
    expect(await guideRes.json()).toEqual({
      chapters: [
        {
          chapterId: copied.chapters[0].id,
          sections: [
            { id: "s-gate", kind: "read-aloud", title: "The Gate", text: "Iron gates groan." },
            { id: "s-guard", kind: "dm-notes", text: "Two guards watch from above." },
          ],
        },
      ],
    });
  });
});
