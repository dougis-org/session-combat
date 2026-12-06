/**
 * @jest-environment node
 */
import { randomUUID } from "crypto";
import { connectToDatabase, closeDatabase, getDatabase } from "@/lib/db";
import { loadCampaignGuide, saveCampaignGuide } from "@/lib/storage/campaignGuideRepo";
import { saveCampaign, deleteCampaign } from "@/lib/storage/campaignRepo";
import { CampaignGuideValidationError } from "@/lib/utils/campaignGuide";
import type { Campaign, CampaignGuide } from "@/lib/types";

describe("campaignGuides storage integration", () => {
  const createdCampaignIds: string[] = [];

  beforeAll(async () => {
    if (!process.env.MONGODB_URI) throw new Error("MONGODB_URI not set");
    await connectToDatabase();
  }, 60000);

  afterEach(async () => {
    const db = await getDatabase();
    if (createdCampaignIds.length > 0) {
      await db
        .collection("campaignGuides")
        .deleteMany({ campaignId: { $in: createdCampaignIds } });
      await db
        .collection("campaigns")
        .deleteMany({ id: { $in: createdCampaignIds } });
      createdCampaignIds.length = 0;
    }
  });

  afterAll(async () => {
    await closeDatabase();
  });

  function makeGuide(campaignId: string, text = "Fog blankets the valley."): CampaignGuide {
    const now = new Date();
    return {
      id: randomUUID(),
      campaignId,
      chapters: [
        {
          chapterId: randomUUID(),
          sections: [
            { kind: "read-aloud", title: "Opening", text },
            { kind: "dm-notes", text: "Keep track of torches." },
            { kind: "handout", title: "Sealed Letter", text: "Meet at dawn." },
          ],
        },
      ],
      createdAt: now,
      updatedAt: now,
    };
  }

  it("T1.1 & T1.3: round-trips guide by campaignId and upserts idempotently with unique index", async () => {
    const campaignId = randomUUID();
    createdCampaignIds.push(campaignId);

    const first = makeGuide(campaignId, "First version.");
    await saveCampaignGuide(first);

    const loadedFirst = await loadCampaignGuide(campaignId);
    expect(loadedFirst).not.toBeNull();
    expect(loadedFirst?.campaignId).toBe(campaignId);
    expect(loadedFirst?.chapters).toEqual(first.chapters);

    const second: CampaignGuide = {
      ...loadedFirst!,
      chapters: [
        {
          chapterId: first.chapters[0].chapterId,
          sections: [{ kind: "read-aloud", text: "Updated version." }],
        },
      ],
      updatedAt: new Date(),
    };
    await saveCampaignGuide(second);

    const loadedSecond = await loadCampaignGuide(campaignId);
    expect(loadedSecond?.chapters).toEqual(second.chapters);

    const db = await getDatabase();
    const count = await db
      .collection("campaignGuides")
      .countDocuments({ campaignId });
    expect(count).toBe(1);

    const indexes = await db.collection("campaignGuides").indexes();
    expect(
      indexes.some((idx) => idx.key?.campaignId === 1 && idx.unique === true),
    ).toBe(true);
  });

  it("T1.2: returns null when no guide exists for campaignId", async () => {
    const result = await loadCampaignGuide(randomUUID());
    expect(result).toBeNull();
  });

  it("T1.4: deleteCampaign cascades to campaignGuides", async () => {
    const campaignId = randomUUID();
    const userId = randomUUID();
    createdCampaignIds.push(campaignId);

    const now = new Date();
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
    await saveCampaignGuide(makeGuide(campaignId));
    expect(await loadCampaignGuide(campaignId)).not.toBeNull();

    await deleteCampaign(campaignId, userId);

    expect(await loadCampaignGuide(campaignId)).toBeNull();
  });

  it("T1.7: rejects invalid/oversized sections without writing to campaignGuides", async () => {
    const campaignId = randomUUID();
    createdCampaignIds.push(campaignId);

    const invalidGuide = makeGuide(campaignId, "x".repeat(5001));
    await expect(saveCampaignGuide(invalidGuide)).rejects.toThrow(
      CampaignGuideValidationError,
    );

    const db = await getDatabase();
    const count = await db
      .collection("campaignGuides")
      .countDocuments({ campaignId });
    expect(count).toBe(0);
  });
});
