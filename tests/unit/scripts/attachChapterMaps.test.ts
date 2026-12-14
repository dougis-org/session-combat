/**
 * @jest-environment node
 */
import path from "node:path";
import { promises as fs } from "node:fs";
import { runAttachCli } from "@/lib/scripts/attachChapterMaps";
import { attachTemplateMapsFromMongo } from "@/lib/utils/localMaps";
import { getDatabase } from "@/lib/db";
import { listTemplateMapsByModule, upsertTemplateMap } from "@/lib/gridfs";
import { loadCampaignGuide, saveGuideChapter } from "@/lib/storage/campaignGuideRepo";

jest.mock("@/lib/db", () => ({ getDatabase: jest.fn() }));
jest.mock("@/lib/gridfs", () => ({
  upsertTemplateMap: jest.fn(),
  listTemplateMapsByModule: jest.fn(),
}));
jest.mock("@/lib/storage/campaignGuideRepo", () => ({
  loadCampaignGuide: jest.fn(),
  saveGuideChapter: jest.fn(),
}));

describe("attachChapterMaps CLI & MongoDB template map storage", () => {
  const env = { MONGODB_URI: "mongodb://localhost:27017", MONGODB_DB: "test-db" };
  const tmpMapsRel = path.join("public", "maps", "local", "_test-attach-unit");
  const tmpMapsAbs = path.resolve(process.cwd(), tmpMapsRel);

  beforeAll(async () => {
    await fs.mkdir(tmpMapsAbs, { recursive: true });
    await fs.writeFile(path.join(tmpMapsAbs, "ch01-01-neverdeath.jpg"), "fake");
    await fs.writeFile(path.join(tmpMapsAbs, "02-01-webs-edge.webp"), "fake");
    await fs.writeFile(path.join(tmpMapsAbs, "Thumbs.db"), "ignore");
  });

  afterAll(async () => {
    await fs.rm(tmpMapsAbs, { recursive: true, force: true });
  });

  beforeEach(() => {
    jest.clearAllMocks();
    (upsertTemplateMap as jest.Mock).mockImplementation(
      async (_db: unknown, input: { filename: string }) =>
        input.filename.startsWith("ch01")
          ? "507f1f77bcf86cd799439011"
          : "507f1f77bcf86cd799439012",
    );
  });

  it("uploads maps to MongoDB GridFS and attaches /api/template-maps URLs idempotently", async () => {
    const out: string[] = [];
    const err: string[] = [];
    const io = { out: (m: string) => out.push(m), err: (m: string) => err.push(m) };

    expect(await runAttachCli(["--help"], {}, io)).toBe(0);
    expect(await runAttachCli(["only-one"], env, io)).toBe(1);
    expect(await runAttachCli(["c-1", tmpMapsRel], {}, io)).toBe(1);
    expect(await runAttachCli(["c-1", "public/maps/local/does-not-exist-xyz"], env, io)).toBe(1);

    const campaign = {
      id: "camp-1",
      moduleName: "VEoR",
      chapters: [
        { id: "ch-b", order: 2, title: "Chapter Two" },
        { id: "ch-a", order: 1, title: "Chapter One" },
      ],
    };
    (getDatabase as jest.Mock).mockResolvedValue({
      collection: () => ({ find: () => ({ toArray: async () => [campaign] }) }),
    });
    (loadCampaignGuide as jest.Mock).mockResolvedValue({
      id: "g-1",
      campaignId: "camp-1",
      chapters: [
        {
          chapterId: "ch-a",
          sections: [
            { id: "existing-note", kind: "dm-notes", text: "Keep me" },
            { id: "local-map-ch1-ch01-01-neverdeath-jpg", kind: "dm-notes", text: "Old", imageUrl: "/maps/local/veor/old.jpg" },
          ],
        },
      ],
    });

    expect(await runAttachCli(["missing-id", tmpMapsRel], env, io)).toBe(1);
    expect(await runAttachCli(["camp-1", tmpMapsRel], env, io)).toBe(0);
    expect(saveGuideChapter).not.toHaveBeenCalled();
    expect(upsertTemplateMap).not.toHaveBeenCalled();

    expect(await runAttachCli(["camp-1", tmpMapsRel, "--apply"], env, io)).toBe(0);
    expect(upsertTemplateMap).toHaveBeenCalledTimes(2);
    expect(saveGuideChapter).toHaveBeenCalledTimes(2);
    const [first, second] = (saveGuideChapter as jest.Mock).mock.calls;
    expect(first[1]).toBe("ch-a");
    expect(first[2]).toHaveLength(2);
    expect(first[2][1]).toMatchObject({
      title: "Map: Neverdeath",
      imageUrl: "/api/template-maps/507f1f77bcf86cd799439011",
    });
    expect(second[1]).toBe("ch-b");
    expect(second[2][0]).toMatchObject({
      title: "Map: Webs Edge",
      imageUrl: "/api/template-maps/507f1f77bcf86cd799439012",
    });

    // --template mode updates global template chapters in place so new copies inherit MongoDB maps
    const updateOne = jest.fn().mockResolvedValue({ modifiedCount: 1 });
    (getDatabase as jest.Mock).mockResolvedValue({
      collection: () => ({
        find: () => ({
          toArray: async () => [
            {
              id: "tpl-veor",
              userId: "GLOBAL",
              moduleName: "VEoR",
              chapters: [
                { id: "t1", order: 1, title: "Ch 1", sections: [{ id: "s1", kind: "dm-notes", text: "Note" }] },
                { id: "t2", order: 2, title: "Ch 2", sections: [] },
              ],
            },
          ],
        }),
        updateOne,
      }),
    });
    expect(await runAttachCli(["--template", "missing-tpl", tmpMapsRel], env, io)).toBe(1);
    expect(await runAttachCli(["--template", "tpl-veor", tmpMapsRel, "--apply"], env, io)).toBe(0);
    expect(updateOne).toHaveBeenCalledTimes(1);

    // attachTemplateMapsFromMongo ingests local dir and pulls stored MongoDB maps onto template chapters
    (listTemplateMapsByModule as jest.Mock).mockResolvedValue([
      { id: "507f1f77bcf86cd799439011", moduleKey: "_test-attach-unit", filename: "ch01-01-neverdeath.jpg", contentType: "image/jpeg" },
      { id: "507f1f77bcf86cd799439012", moduleKey: "_test-attach-unit", filename: "02-01-webs-edge.webp", contentType: "image/webp" },
    ]);
    const mockDb = { collection: () => ({ find: jest.fn() }) } as never;
    const attached = await attachTemplateMapsFromMongo(mockDb, "_test-attach-unit", [
      { id: "t1", order: 1, title: "Ch 1", sections: [{ id: "s1", kind: "dm-notes", text: "Note" }] },
      { id: "t2", order: 2, title: "Ch 2" },
    ]);
    expect(attached[0].sections).toHaveLength(2);
    expect(attached[0].sections?.[1].imageUrl).toBe("/api/template-maps/507f1f77bcf86cd799439011");
    expect(attached[1].sections?.[0].imageUrl).toBe("/api/template-maps/507f1f77bcf86cd799439012");
  });
});
