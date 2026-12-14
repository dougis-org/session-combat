/**
 * @jest-environment node
 */
import path from "node:path";
import { promises as fs } from "node:fs";
import { runAttachCli } from "@/lib/scripts/attachChapterMaps";
import { attachDiscoveredLocalMaps } from "@/lib/utils/localMaps";
import { getDatabase } from "@/lib/db";
import { loadCampaignGuide, saveGuideChapter } from "@/lib/storage/campaignGuideRepo";

jest.mock("@/lib/db", () => ({ getDatabase: jest.fn() }));
jest.mock("@/lib/storage/campaignGuideRepo", () => ({
  loadCampaignGuide: jest.fn(),
  saveGuideChapter: jest.fn(),
}));

describe("attachChapterMaps CLI", () => {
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

  it("validates args/env/path, skips writes in dry-run, and applies maps idempotently in chapter order", async () => {
    const out: string[] = [];
    const err: string[] = [];
    const io = { out: (m: string) => out.push(m), err: (m: string) => err.push(m) };

    expect(await runAttachCli(["--help"], {}, io)).toBe(0);
    expect(await runAttachCli(["only-one"], env, io)).toBe(1);
    expect(await runAttachCli(["c-1", tmpMapsRel], {}, io)).toBe(1);
    expect(await runAttachCli(["c-1", "../outside"], env, io)).toBe(1);

    const campaign = {
      id: "camp-1",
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
            { id: "local-map-ch1-ch01-01-neverdeath-jpg", kind: "dm-notes", text: "Old", imageUrl: "/old.jpg" },
          ],
        },
      ],
    });

    expect(await runAttachCli(["missing-id", tmpMapsRel], env, io)).toBe(1);
    expect(await runAttachCli(["camp-1", tmpMapsRel], env, io)).toBe(0);
    expect(saveGuideChapter).not.toHaveBeenCalled();

    expect(await runAttachCli(["camp-1", tmpMapsRel, "--apply"], env, io)).toBe(0);
    expect(saveGuideChapter).toHaveBeenCalledTimes(2);
    const [first, second] = (saveGuideChapter as jest.Mock).mock.calls;
    expect(first[1]).toBe("ch-a");
    expect(first[2]).toHaveLength(2);
    expect(first[2][1]).toMatchObject({
      title: "Map: Neverdeath",
      imageUrl: "/maps/local/_test-attach-unit/ch01-01-neverdeath.jpg",
    });
    expect(second[1]).toBe("ch-b");
    expect(second[2][0]).toMatchObject({
      title: "Map: Webs Edge",
      imageUrl: "/maps/local/_test-attach-unit/02-01-webs-edge.webp",
    });

    // --template mode updates global template chapters in place so new copies inherit maps
    const updateOne = jest.fn().mockResolvedValue({ modifiedCount: 1 });
    (getDatabase as jest.Mock).mockResolvedValue({
      collection: () => ({
        find: () => ({
          toArray: async () => [
            {
              id: "tpl-veor",
              userId: "GLOBAL",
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

    // attachDiscoveredLocalMaps auto-attaches maps under public/maps/local/<moduleName>/
    const attached = attachDiscoveredLocalMaps(
      "_test-attach-unit",
      [
        { id: "t1", order: 1, title: "Ch 1", sections: [{ id: "s1", kind: "dm-notes", text: "Note" }] },
        { id: "t2", order: 2, title: "Ch 2" },
      ],
    );
    expect(attached[0].sections).toHaveLength(2);
    expect(attached[0].sections?.[1].imageUrl).toBe(
      "/maps/local/_test-attach-unit/ch01-01-neverdeath.jpg",
    );
    expect(attached[1].sections?.[0].imageUrl).toBe(
      "/maps/local/_test-attach-unit/02-01-webs-edge.webp",
    );
  });
});
