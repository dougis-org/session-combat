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
const DB_DOWN = () => new Error("db down");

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
  describe("loadCampaignGuide", () => {
    it("returns normalized guide on hit and null on miss", async () => {
      mockCollection({ findOne: { ...SAMPLE_GUIDE, _id: "mongo-id-1" } });
      const loaded = await repo.loadCampaignGuide("camp-1");
      expect(loaded).toMatchObject({ id: "guide-1", campaignId: "camp-1" });
      expectLoggedOutcome(getLogSpy(), "success");

      mockCollection({ findOne: null });
      await expect(repo.loadCampaignGuide("camp-missing")).resolves.toBeNull();
    });

    it("wraps driver failures in StorageError", async () => {
      mockCollection({ findOne: DB_DOWN() });
      await expectStorageError(repo.loadCampaignGuide("camp-1"), {
        op: "loadCampaignGuide",
        collection: "campaignGuides",
      });
    });
  });

  describe("saveCampaignGuide", () => {
    it("strips _id and upserts by campaignId", async () => {
      const col = mockCollection();
      await repo.saveCampaignGuide({ ...SAMPLE_GUIDE, _id: "mongo-id-1" });

      expect(col.updateOne).toHaveBeenCalledWith(
        { campaignId: "camp-1" },
        {
          $set: expect.not.objectContaining({ _id: expect.anything() }),
        },
        { upsert: true },
      );
      expectLoggedOutcome(getLogSpy(), "success");
    });

    it("rejects invalid sections before touching the database", async () => {
      const col = mockCollection();
      const invalid: CampaignGuide = {
        ...SAMPLE_GUIDE,
        chapters: [
          {
            chapterId: "ch-1",
            sections: [{ id: "sec-bad", kind: "invalid" as never, text: "Bad" }],
          },
        ],
      };

      await expect(repo.saveCampaignGuide(invalid)).rejects.toThrow(
        CampaignGuideValidationError,
      );
      expect(getDatabase).not.toHaveBeenCalled();
      expect(col.updateOne).not.toHaveBeenCalled();
    });

    it("wraps driver failures in StorageError", async () => {
      mockCollection({ updateOne: DB_DOWN() });
      await expectStorageError(repo.saveCampaignGuide(SAMPLE_GUIDE), {
        op: "saveCampaignGuide",
        collection: "campaignGuides",
      });
    });
  });
});
