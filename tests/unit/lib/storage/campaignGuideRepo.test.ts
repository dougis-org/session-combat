/**
 * @jest-environment node
 */
import * as repo from "@/lib/storage/campaignGuideRepo";
import { CampaignGuideValidationError } from "@/lib/utils/campaignGuide";
import type { CampaignGuide } from "@/lib/types";
import { getDatabase } from "@/lib/db";

jest.mock("@/lib/db", () => ({ getDatabase: jest.fn() }));
import {
  mockCollection,
  installStorageLogSpy,
  expectStorageError,
  expectLoggedOutcome,
} from "./_repoMock";

const getLogSpy = installStorageLogSpy();

const SAMPLE_GUIDE: CampaignGuide = {
  id: "guide-1",
  campaignId: "camp-1",
  chapters: [
    {
      chapterId: "ch-1",
      sections: [{ id: "sec-1", kind: "read-aloud", title: "Arrival", text: "Mist rolls in." }],
    },
  ],
  createdAt: new Date("2026-01-01T00:00:00Z"),
  updatedAt: new Date("2026-01-01T00:00:00Z"),
};

describe("campaignGuideRepo", () => {
  it("supports load/save, _id stripping, pre-DB validation, and StorageError wrapping", async () => {
    mockCollection({ findOne: { ...SAMPLE_GUIDE, _id: "mongo-id-1" } });
    expect(await repo.loadCampaignGuide("camp-1")).toMatchObject({ id: "guide-1", campaignId: "camp-1" });
    expectLoggedOutcome(getLogSpy(), "success");

    mockCollection({ findOne: null });
    await expect(repo.loadCampaignGuide("camp-missing")).resolves.toBeNull();

    mockCollection({ findOne: new Error("db down") });
    await expectStorageError(repo.loadCampaignGuide("camp-1"), {
      op: "loadCampaignGuide",
      collection: "campaignGuides",
    });

    const col = mockCollection();
    await repo.saveCampaignGuide({ ...SAMPLE_GUIDE, _id: "mongo-id-1" });
    expect(col.updateOne).toHaveBeenCalledWith(
      { campaignId: "camp-1" },
      { $set: expect.not.objectContaining({ _id: expect.anything() }) },
      { upsert: true },
    );

    jest.clearAllMocks();
    const invalid: CampaignGuide = {
      ...SAMPLE_GUIDE,
      chapters: [{ chapterId: "ch-1", sections: [{ id: "sec-bad", kind: "invalid" as never, text: "Bad" }] }],
    };
    await expect(repo.saveCampaignGuide(invalid)).rejects.toThrow(CampaignGuideValidationError);
    expect(getDatabase).not.toHaveBeenCalled();

    mockCollection({ updateOne: new Error("db down") });
    await expectStorageError(repo.saveCampaignGuide(SAMPLE_GUIDE), {
      op: "saveCampaignGuide",
      collection: "campaignGuides",
    });
  });
});
