import { randomUUID } from "crypto";
import { getDatabase } from "@/lib/db";
import { runStorageOp } from "@/lib/storage/runOp";
import { normalizeStoredEntityId } from "@/lib/storage/helpers";
import { validateChapterSections, validateGuideChapters } from "@/lib/utils/campaignGuide";
import type { CampaignGuide, ChapterSection } from "@/lib/types";

const MAX_SAVE_ATTEMPTS = 3;
const DUPLICATE_KEY_CODE = 11000;

const isDuplicateKeyError = (error: unknown): boolean =>
  typeof error === "object" && error !== null && (error as { code?: unknown }).code === DUPLICATE_KEY_CODE;

export async function loadCampaignGuide(
  campaignId: string,
): Promise<CampaignGuide | null> {
  return runStorageOp(
    {
      name: "loadCampaignGuide",
      collection: "campaignGuides",
      isEmpty: (res) => res === null,
    },
    async () => {
      const db = await getDatabase();
      const guide = await db
        .collection<CampaignGuide>("campaignGuides")
        .findOne({ campaignId });
      return guide ? normalizeStoredEntityId(guide) : null;
    },
  );
}

export async function saveCampaignGuide(guide: CampaignGuide): Promise<void> {
  validateGuideChapters(guide.chapters);
  return runStorageOp(
    { name: "saveCampaignGuide", collection: "campaignGuides" },
    async () => {
      const db = await getDatabase();
      // Timestamps are repo-owned: caller values are never persisted. `$max` keeps
      // updatedAt monotonic so a slower concurrent write cannot move it behind createdAt.
      const { _id, createdAt: _createdAt, updatedAt: _updatedAt, ...guideData } = guide;
      const now = new Date();
      await db
        .collection<CampaignGuide>("campaignGuides")
        .updateOne(
          { campaignId: guide.campaignId },
          {
            $set: guideData,
            $max: { updatedAt: now },
            $setOnInsert: { createdAt: now },
          },
          { upsert: true },
        );
    },
  );
}

/**
 * Insert the guide only if no document exists for guide.campaignId.
 * Returns true if inserted, false if one already existed (E11000).
 * Timestamps are owned by the repo: any caller-supplied createdAt/updatedAt
 * are ignored and both are stamped with a single server-side `now`.
 */
export async function createCampaignGuideIfAbsent(
  guide: Omit<CampaignGuide, "createdAt" | "updatedAt">,
): Promise<boolean> {
  validateGuideChapters(guide.chapters);
  return runStorageOp(
    { name: "createCampaignGuideIfAbsent", collection: "campaignGuides" },
    async () => {
      const db = await getDatabase();
      const raw = guide as CampaignGuide;
      const { _id, createdAt: _createdAt, updatedAt: _updatedAt, ...guideData } = raw;
      const now = new Date();
      try {
        await db
          .collection<CampaignGuide>("campaignGuides")
          .insertOne({ ...guideData, createdAt: now, updatedAt: now });
        return true;
      } catch (error) {
        if (isDuplicateKeyError(error)) return false;
        throw error;
      }
    },
  );
}

/** Removes one chapter's entry; never creates a guide document. */
export async function clearGuideChapter(
  campaignId: string,
  chapterId: string,
): Promise<void> {
  return runStorageOp(
    { name: "clearGuideChapter", collection: "campaignGuides" },
    async () => {
      const db = await getDatabase();
      await db
        .collection<CampaignGuide>("campaignGuides")
        .updateOne(
          { campaignId },
          { $pull: { chapters: { chapterId } }, $max: { updatedAt: new Date() } },
        );
    },
  );
}

/**
 * Replaces one chapter's sections with atomic per-chapter updates (no
 * whole-document read-modify-write). An empty array clears the chapter.
 */
export async function saveGuideChapter(
  campaignId: string,
  chapterId: string,
  sections: ChapterSection[],
): Promise<void> {
  validateChapterSections(sections, "sections");
  if (sections.length === 0) return clearGuideChapter(campaignId, chapterId);
  return runStorageOp(
    { name: "saveGuideChapter", collection: "campaignGuides" },
    async () => {
      const db = await getDatabase();
      const col = db.collection<CampaignGuide>("campaignGuides");
      for (let attempt = 1; ; attempt++) {
        const now = new Date();
        try {
          const replaced = await col.updateOne(
            { campaignId, "chapters.chapterId": chapterId },
            { $set: { "chapters.$.sections": sections }, $max: { updatedAt: now } },
          );
          if (replaced.matchedCount > 0) return;
          await col.updateOne(
            { campaignId, "chapters.chapterId": { $ne: chapterId } },
            {
              $push: { chapters: { chapterId, sections } },
              $max: { updatedAt: now },
              $setOnInsert: { id: randomUUID(), campaignId, createdAt: now },
            },
            { upsert: true },
          );
          return;
        } catch (error) {
          if (!isDuplicateKeyError(error) || attempt >= MAX_SAVE_ATTEMPTS) throw error;
        }
      }
    },
  );
}
