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
      {
        $set: expect.not.objectContaining({ _id: expect.anything() }),
        $max: { updatedAt: expect.any(Date) },
        $setOnInsert: expect.any(Object),
      },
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

  describe("repo-owned timestamps and per-chapter writes", () => {
    const NOW = new Date("2026-06-01T12:00:00Z");
    const SECTIONS = [{ id: "s1", kind: "read-aloud" as const, text: "Hello" }];
    const dupKey = () => Object.assign(new Error("E11000 duplicate key"), { code: 11000 });

    beforeEach(() => {
      jest.useFakeTimers().setSystemTime(NOW);
    });
    afterEach(() => {
      jest.useRealTimers();
    });

    // T1, T2, T3
    it("saveCampaignGuide stamps server timestamps and ignores caller values", async () => {
      const col = mockCollection();
      await repo.saveCampaignGuide({
        ...SAMPLE_GUIDE,
        _id: "mongo-id",
        createdAt: new Date("2000-01-01"),
        updatedAt: new Date("2000-01-02"),
      });
      const [filter, update, opts] = col.updateOne.mock.calls[0] as unknown as [
        unknown,
        Record<string, Record<string, unknown>>,
        unknown,
      ];
      expect(filter).toEqual({ campaignId: "camp-1" });
      expect(opts).toEqual({ upsert: true });
      expect(update.$set).not.toHaveProperty("createdAt");
      expect(update.$set).not.toHaveProperty("_id");
      expect(update.$max).toEqual({ updatedAt: NOW });
      expect(update.$set).not.toHaveProperty("updatedAt");
      expect(update.$setOnInsert).toEqual({ createdAt: NOW });
      expect(update.$set.chapters).toEqual(SAMPLE_GUIDE.chapters);

      jest.setSystemTime(new Date("2026-06-02T00:00:00Z"));
      await repo.saveCampaignGuide(SAMPLE_GUIDE);
      const second = (col.updateOne.mock.calls[1] as unknown as unknown[])[1] as Record<string, Record<string, unknown>>;
      expect(second.$max).toEqual({ updatedAt: new Date("2026-06-02T00:00:00Z") });
      expect(second.$setOnInsert.createdAt).toEqual(new Date("2026-06-02T00:00:00Z"));
    });

    // T4
    it("clearGuideChapter pulls the chapter and bumps updatedAt without upserting", async () => {
      const col = mockCollection();
      await repo.clearGuideChapter("camp-1", "ch-1");
      expect(col.updateOne).toHaveBeenCalledTimes(1);
      expect(col.updateOne).toHaveBeenCalledWith(
        { campaignId: "camp-1" },
        { $pull: { chapters: { chapterId: "ch-1" } }, $max: { updatedAt: NOW } },
      );
    });

    // T5
    it("clearGuideChapter never inserts when no doc exists", async () => {
      const col = mockCollection({ updateOne: { matchedCount: 0, modifiedCount: 0 } });
      await expect(repo.clearGuideChapter("camp-x", "ch-1")).resolves.toBeUndefined();
      expect(col.updateOne.mock.calls[0]).toHaveLength(2);
      expect(col.insertOne).not.toHaveBeenCalled();
    });

    // T6
    it("saveGuideChapter replaces an existing chapter's sections via positional $set", async () => {
      const col = mockCollection();
      await repo.saveGuideChapter("camp-1", "ch-1", SECTIONS);
      expect(col.updateOne).toHaveBeenCalledTimes(1);
      expect(col.updateOne).toHaveBeenCalledWith(
        { campaignId: "camp-1", "chapters.chapterId": "ch-1" },
        { $set: { "chapters.$.sections": SECTIONS }, $max: { updatedAt: NOW } },
      );
    });

    // T7
    it("saveGuideChapter appends via guarded upsert when the chapter is absent", async () => {
      const col = mockCollection();
      col.updateOne
        .mockResolvedValueOnce({ matchedCount: 0, modifiedCount: 0 } as never)
        .mockResolvedValueOnce({ matchedCount: 0, upsertedCount: 1 } as never);
      await repo.saveGuideChapter("camp-1", "ch-2", SECTIONS);
      expect(col.updateOne).toHaveBeenCalledTimes(2);
      const [filter, update, opts] = col.updateOne.mock.calls[1] as unknown as [
        unknown,
        Record<string, Record<string, unknown>>,
        unknown,
      ];
      expect(filter).toEqual({ campaignId: "camp-1", "chapters.chapterId": { $ne: "ch-2" } });
      expect(opts).toEqual({ upsert: true });
      expect(update.$push).toEqual({ chapters: { chapterId: "ch-2", sections: SECTIONS } });
      expect(update.$max).toEqual({ updatedAt: NOW });
      expect(update.$set).toBeUndefined();
      expect(update.$setOnInsert).toEqual({
        id: expect.any(String),
        campaignId: "camp-1",
        createdAt: NOW,
      });
    });

    // T8
    it("saveGuideChapter with no sections delegates to clearGuideChapter", async () => {
      const col = mockCollection();
      await repo.saveGuideChapter("camp-1", "ch-1", []);
      expect(col.updateOne).toHaveBeenCalledTimes(1);
      expect(col.updateOne).toHaveBeenCalledWith(
        { campaignId: "camp-1" },
        { $pull: { chapters: { chapterId: "ch-1" } }, $max: { updatedAt: NOW } },
      );
    });

    // T9
    it("saveGuideChapter retries E11000 and gives up after 3 attempts", async () => {
      let col = mockCollection();
      col.updateOne
        .mockResolvedValueOnce({ matchedCount: 0 } as never)
        .mockRejectedValueOnce(dupKey() as never)
        .mockResolvedValueOnce({ matchedCount: 1 } as never);
      await expect(repo.saveGuideChapter("camp-1", "ch-2", SECTIONS)).resolves.toBeUndefined();
      expect(col.updateOne).toHaveBeenCalledTimes(3);

      col = mockCollection();
      col.updateOne.mockImplementation(((filter: Record<string, unknown>) =>
        typeof filter["chapters.chapterId"] === "object"
          ? Promise.reject(dupKey())
          : Promise.resolve({ matchedCount: 0 })) as never);
      await expectStorageError(repo.saveGuideChapter("camp-1", "ch-2", SECTIONS), {
        op: "saveGuideChapter",
        collection: "campaignGuides",
      });
      expect(col.updateOne).toHaveBeenCalledTimes(6);
    });

    it("saveGuideChapter validates sections before touching the database", async () => {
      jest.mocked(getDatabase).mockClear();
      await expect(
        repo.saveGuideChapter("camp-1", "ch-1", [{ id: "s", kind: "bad" as never, text: "x" }]),
      ).rejects.toThrow(CampaignGuideValidationError);
      expect(getDatabase).not.toHaveBeenCalled();
    });

    it("saveGuideChapter does not retry non-duplicate errors", async () => {
      const col = mockCollection({ updateOne: new Error("db down") });
      await expectStorageError(repo.saveGuideChapter("camp-1", "ch-1", SECTIONS));
      expect(col.updateOne).toHaveBeenCalledTimes(1);
    });
  });
});
