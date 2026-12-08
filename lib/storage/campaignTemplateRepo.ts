import { getDatabase } from "@/lib/db";
import { runStorageOp } from "@/lib/storage/runOp";
import { CampaignTemplate } from "@/lib/types";
import { normalizeStoredEntityId } from "@/lib/storage/helpers";
import { GLOBAL_USER_ID } from "@/lib/constants";

export async function loadGlobalCampaignTemplates(): Promise<CampaignTemplate[]> {
  return runStorageOp(
    {
      name: "loadGlobalCampaignTemplates",
      collection: "campaignTemplates",
      isEmpty: (res) => res.length === 0,
    },
    async () => {
      const db = await getDatabase();
      const templates = await db
        .collection<CampaignTemplate>("campaignTemplates")
        .find(
          { userId: GLOBAL_USER_ID },
          { projection: { "chapters.sections": 0 } },
        )
        .sort({ name: 1 })
        .collation({ locale: "en", strength: 2 })
        .toArray();
      return templates.map(normalizeStoredEntityId);
    },
  );
}

export async function loadGlobalCampaignTemplateById(id: string): Promise<CampaignTemplate | null> {
  // Guard the by-id lookup against non-string / oversized input before it
  // reaches the query, mirroring `storage.loadSpellById` (the equivalent
  // global-template-by-id read). A bad id is "not found", not an error.
  if (!id || typeof id !== "string" || id.length > 64) {
    return null;
  }
  return runStorageOp(
    {
      name: "loadGlobalCampaignTemplateById",
      collection: "campaignTemplates",
      isEmpty: (res) => res === null,
    },
    async () => {
      const db = await getDatabase();
      const template = await db
        .collection<CampaignTemplate>("campaignTemplates")
        .findOne({ id, userId: GLOBAL_USER_ID });
      return template ? normalizeStoredEntityId(template) : null;
    },
  );
}

export async function saveCampaignTemplate(template: CampaignTemplate): Promise<void> {
  return runStorageOp(
    { name: "saveCampaignTemplate", collection: "campaignTemplates" },
    async () => {
      const db = await getDatabase();
      const { _id, ...templateData } = template;
      await db
        .collection<CampaignTemplate>("campaignTemplates")
        .updateOne(
          { id: template.id, userId: template.userId },
          { $set: templateData },
          { upsert: true },
        );
    },
  );
}

export async function deleteCampaignTemplate(id: string): Promise<boolean> {
  return runStorageOp(
    { name: "deleteCampaignTemplate", collection: "campaignTemplates" },
    async () => {
      const db = await getDatabase();
      const result = await db
        .collection<CampaignTemplate>("campaignTemplates")
        .deleteOne({ id, userId: GLOBAL_USER_ID });
      return result.deletedCount > 0;
    },
  );
}
