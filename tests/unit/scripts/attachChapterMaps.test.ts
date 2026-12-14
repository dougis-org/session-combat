/**
 * @jest-environment node
 */
import path from "node:path";
import { promises as fs } from "node:fs";
import { runAttachCli } from "@/lib/scripts/attachChapterMaps";
import { getDatabase } from "@/lib/db";
import { loadCampaignGuide, saveGuideChapter } from "@/lib/storage/campaignGuideRepo";
import type { CliIo } from "@/lib/scripts/cliCommon";

jest.mock("@/lib/db", () => ({
  getDatabase: jest.fn(),
}));

jest.mock("@/lib/storage/campaignGuideRepo", () => ({
  loadCampaignGuide: jest.fn(),
  saveGuideChapter: jest.fn(),
}));

function makeIo(): { io: CliIo; out: string[]; err: string[] } {
  const out: string[] = [];
  const err: string[] = [];
  return {
    out,
    err,
    io: { out: (m) => out.push(m), err: (m) => err.push(m) },
  };
}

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

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("prints usage on --help and validates args, env, and public/ path containment", async () => {
    const helpIo = makeIo();
    expect(await runAttachCli(["--help"], {}, helpIo.io)).toBe(0);
    expect(helpIo.out.join("\n")).toContain("Usage:");

    const badArgsIo = makeIo();
    expect(await runAttachCli(["only-one-arg"], env, badArgsIo.io)).toBe(1);

    const noEnvIo = makeIo();
    expect(await runAttachCli(["c-1", tmpMapsRel], {}, noEnvIo.io)).toBe(1);
    expect(noEnvIo.err.join("\n")).toContain("MONGODB_URI");

    const outsideIo = makeIo();
    expect(await runAttachCli(["c-1", "../outside"], env, outsideIo.io)).toBe(1);
    expect(outsideIo.err.join("\n")).toContain("inside public/");
  });

  it("handles missing campaign, dry-run non-mutation, apply persistence, and idempotency", async () => {
    const campaign = {
      id: "camp-1",
      chapters: [
        { id: "ch-b", order: 2, title: "Chapter Two" },
        { id: "ch-a", order: 1, title: "Chapter One" },
      ],
    };
    (getDatabase as jest.Mock).mockResolvedValue({
      collection: () => ({
        find: () => ({ toArray: async () => [campaign] }),
      }),
    });
    (loadCampaignGuide as jest.Mock).mockResolvedValue({
      id: "g-1",
      campaignId: "camp-1",
      chapters: [
        {
          chapterId: "ch-a",
          sections: [
            { id: "existing-note", kind: "dm-notes", text: "Keep me" },
            {
              id: "local-map-ch1-ch01-01-neverdeath-jpg",
              kind: "dm-notes",
              title: "Old",
              text: "Old",
              imageUrl: "/old.jpg",
            },
          ],
        },
      ],
    });

    // Missing campaign
    const missingIo = makeIo();
    expect(await runAttachCli(["missing-id", tmpMapsRel], env, missingIo.io)).toBe(1);
    expect(missingIo.err.join("\n")).toContain("Campaign not found");

    // Dry run writes nothing
    const dryIo = makeIo();
    expect(await runAttachCli(["camp-1", tmpMapsRel], env, dryIo.io)).toBe(0);
    expect(dryIo.out.join("\n")).toContain("matchedMaps=2 mode=dry-run");
    expect(saveGuideChapter).not.toHaveBeenCalled();

    // Apply writes both chapters in order, preserving existing notes and replacing duplicate map IDs idempotently
    const applyIo = makeIo();
    expect(await runAttachCli(["camp-1", tmpMapsRel, "--apply"], env, applyIo.io)).toBe(0);
    expect(applyIo.out.join("\n")).toContain("matchedMaps=2 mode=apply");
    expect(saveGuideChapter).toHaveBeenCalledTimes(2);

    const [firstCall, secondCall] = (saveGuideChapter as jest.Mock).mock.calls;
    expect(firstCall[1]).toBe("ch-a");
    expect(firstCall[2]).toHaveLength(2);
    expect(firstCall[2][0].id).toBe("existing-note");
    expect(firstCall[2][1]).toMatchObject({
      id: "local-map-ch1-ch01-01-neverdeath-jpg",
      title: "Map: Neverdeath",
      imageUrl: "/maps/local/_test-attach-unit/ch01-01-neverdeath.jpg",
    });

    expect(secondCall[1]).toBe("ch-b");
    expect(secondCall[2][0]).toMatchObject({
      title: "Map: Webs Edge",
      imageUrl: "/maps/local/_test-attach-unit/02-01-webs-edge.webp",
    });
  });
});
