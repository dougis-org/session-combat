/**
 * @jest-environment node
 */
import { randomUUID } from "crypto";
import { connectToDatabase, closeDatabase, getDatabase } from "@/lib/db";
import { loadCampaignGuide, saveCampaignGuide, saveGuideChapter, clearGuideChapter } from "@/lib/storage/campaignGuideRepo";
import { saveCampaign, deleteCampaign } from "@/lib/storage/campaignRepo";
import { CampaignGuideValidationError } from "@/lib/utils/campaignGuide";
import type { Campaign, CampaignGuide } from "@/lib/types";

describe("campaignGuides storage integration", () => {
  const createdCampaignIds: string[] = [];

  beforeAll(connectToDatabase, 60000);
  afterAll(closeDatabase);

  afterEach(async () => {
    const db = await getDatabase();
    await db.collection("campaignGuides").deleteMany({ campaignId: { $in: createdCampaignIds } });
    await db.collection("campaigns").deleteMany({ id: { $in: createdCampaignIds } });
    createdCampaignIds.length = 0;
  });

  it("T1.1–T1.4 & T1.7: round-trips, upserts uniquely, cascades delete, and rejects invalid guides pre-write", async () => {
    expect(await loadCampaignGuide(randomUUID())).toBeNull();

    const campaignId = randomUUID();
    const userId = randomUUID();
    const chapterId = randomUUID();
    createdCampaignIds.push(campaignId);
    const now = new Date();

    const first: CampaignGuide = {
      id: randomUUID(),
      campaignId,
      chapters: [
        {
          chapterId,
          sections: [
            { id: "s-1", kind: "read-aloud", title: "Opening", text: "First version." },
            { id: "s-2", kind: "dm-notes", text: "Keep track of torches." },
            { id: "s-3", kind: "handout", title: "Sealed Letter", text: "Meet at dawn." },
          ],
        },
      ],
      createdAt: now,
      updatedAt: now,
    };
    await saveCampaignGuide(first);

    const loadedFirst = await loadCampaignGuide(campaignId);
    expect(loadedFirst?.campaignId).toBe(campaignId);
    expect(loadedFirst?.chapters).toEqual(first.chapters);

    const second: CampaignGuide = {
      ...loadedFirst!,
      chapters: [{ chapterId, sections: [{ id: "s-updated", kind: "read-aloud", text: "Updated version." }] }],
      updatedAt: new Date(),
    };
    await saveCampaignGuide(second);
    expect((await loadCampaignGuide(campaignId))?.chapters).toEqual(second.chapters);

    const db = await getDatabase();
    expect(await db.collection("campaignGuides").countDocuments({ campaignId })).toBe(1);
    expect(await db.collection("campaignGuides").indexes()).toContainEqual(
      expect.objectContaining({ key: { campaignId: 1 }, unique: true }),
    );

    const campaign: Campaign = {
      id: campaignId,
      userId,
      name: "Guide Cascade Test",
      moduleName: "Test Module",
      chapters: [],
      partyIds: [],
      status: "active",
      notes: "",
      createdAt: now,
      updatedAt: now,
    };
    await saveCampaign(campaign);
    await deleteCampaign(campaignId, userId);
    expect(await loadCampaignGuide(campaignId)).toBeNull();

    const badId = randomUUID();
    createdCampaignIds.push(badId);
    await expect(
      saveCampaignGuide({
        ...first,
        id: randomUUID(),
        campaignId: badId,
        chapters: [{ chapterId, sections: [{ id: "s-bad", kind: "read-aloud", text: "x".repeat(5001) }] }],
      }),
    ).rejects.toThrow(CampaignGuideValidationError);
    expect(await db.collection("campaignGuides").countDocuments({ campaignId: badId })).toBe(0);
  });

  it("keeps updatedAt >= createdAt when a slower concurrent write finishes after the guide was created", async () => {
    const campaignId = randomUUID();
    createdCampaignIds.push(campaignId);
    const section = (id: string) => [{ id, kind: "dm-notes" as const, text: id }];
    jest.useFakeTimers({ doNotFake: ["nextTick", "setImmediate", "setTimeout", "setInterval", "clearTimeout", "clearInterval", "queueMicrotask"] });
    try {
      jest.setSystemTime(new Date("2026-06-02T00:00:00Z"));
      await saveGuideChapter(campaignId, "ch-1", section("fast"));
      // A slower writer captured an earlier clock reading before the guide existed.
      jest.setSystemTime(new Date("2026-06-01T00:00:00Z"));
      await saveGuideChapter(campaignId, "ch-2", section("slow"));
      await clearGuideChapter(campaignId, "ch-2");
    } finally {
      jest.useRealTimers();
    }
    const db = await getDatabase();
    const doc = await db.collection("campaignGuides").findOne({ campaignId });
    expect((doc!.updatedAt as Date).getTime()).toBeGreaterThanOrEqual((doc!.createdAt as Date).getTime());
    expect(doc!.createdAt).toEqual(new Date("2026-06-02T00:00:00Z"));
  });
});
