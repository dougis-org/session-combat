/**
 * @jest-environment node
 */
import { randomUUID } from "crypto";
import { ObjectId } from "mongodb";
import { NextRequest } from "next/server";
import * as dbModule from "@/lib/db";
import { connectToDatabase, closeDatabase, getDatabase } from "@/lib/db";
import { GLOBAL_USER_ID } from "@/lib/constants";
import * as campaignGuideRepo from "@/lib/storage/campaignGuideRepo";
import {
  createCampaignGuideIfAbsent,
  loadCampaignGuide,
  saveCampaignGuide,
  saveGuideChapter,
} from "@/lib/storage/campaignGuideRepo";
import { addMember } from "@/lib/storage/membershipRepo";
import { CampaignGuideValidationError } from "@/lib/utils/campaignGuide";
import { backportGuideId } from "@/lib/utils/guideBackport";
import {
  parseArgs,
  runBackport,
  runCli,
} from "@/lib/scripts/backportChapterGuides";
import { UsageError, type CliIo } from "@/lib/scripts/cliCommon";
import { GET as getGuideRoute } from "@/app/api/campaigns/[id]/guide/route";
import { generateToken } from "@/lib/auth";
import type { Campaign, CampaignGuide, CampaignTemplate } from "@/lib/types";

function makeIo(): { io: CliIo; out: string[]; err: string[] } {
  const out: string[] = [];
  const err: string[] = [];
  return {
    out,
    err,
    io: {
      out: (m) => out.push(m),
      err: (m) => err.push(m),
    },
  };
}

describe("backportChapterGuides integration (#855)", () => {
  const templateIds: string[] = [];
  const campaignIds: string[] = [];
  const createdUserObjectIds: ObjectId[] = [];

  beforeAll(connectToDatabase, 60000);
  afterAll(closeDatabase);

  afterEach(async () => {
    jest.restoreAllMocks();
    const db = await getDatabase();
    if (campaignIds.length > 0) {
      await db.collection("campaignGuides").deleteMany({ campaignId: { $in: campaignIds } });
      await db.collection("campaignMembers").deleteMany({ campaignId: { $in: campaignIds } });
      await db.collection("campaigns").deleteMany({ id: { $in: campaignIds } });
      campaignIds.length = 0;
    }
    if (templateIds.length > 0) {
      await db.collection("campaignTemplates").deleteMany({ id: { $in: templateIds } });
      templateIds.length = 0;
    }
    if (createdUserObjectIds.length > 0) {
      await db.collection("users").deleteMany({ _id: { $in: createdUserObjectIds } });
      createdUserObjectIds.length = 0;
    }
  });

  async function seedTemplate(tpl: CampaignTemplate): Promise<void> {
    templateIds.push(tpl.id);
    const db = await getDatabase();
    await db.collection<CampaignTemplate>("campaignTemplates").insertOne(tpl);
  }

  async function seedCampaign(cmp: Campaign): Promise<void> {
    campaignIds.push(cmp.id);
    const db = await getDatabase();
    await db.collection<Campaign>("campaigns").insertOne(cmp);
  }

  it("TC-6: createCampaignGuideIfAbsent inserts once, ignores caller timestamps, rejects invalid sections, and returns false on duplicate", async () => {
    const campaignId = randomUUID();
    campaignIds.push(campaignId);
    const chId = randomUUID();

    // Invalid sections rejected before write
    await expect(
      createCampaignGuideIfAbsent({
        id: backportGuideId(campaignId),
        campaignId,
        chapters: [{ chapterId: chId, sections: [{ id: "s1", kind: "read-aloud", text: "   " }] }],
      }),
    ).rejects.toThrow(CampaignGuideValidationError);
    expect(await loadCampaignGuide(campaignId)).toBeNull();

    // Sneak caller timestamps via type cast — repo must ignore them and stamp createdAt === updatedAt
    const bogusPast = new Date("2000-01-01T00:00:00.000Z");
    const bogusFuture = new Date("2099-01-01T00:00:00.000Z");
    const before = Date.now();
    const inserted = await createCampaignGuideIfAbsent({
      id: backportGuideId(campaignId),
      campaignId,
      chapters: [{ chapterId: chId, sections: [{ id: "s1", kind: "read-aloud", text: "Hello" }] }],
      createdAt: bogusPast,
      updatedAt: bogusFuture,
    } as unknown as Omit<CampaignGuide, "createdAt" | "updatedAt">);
    const after = Date.now();

    expect(inserted).toBe(true);
    const stored = await loadCampaignGuide(campaignId);
    expect(stored).not.toBeNull();
    expect(stored!.createdAt.getTime()).toBe(stored!.updatedAt.getTime());
    expect(stored!.createdAt.getTime()).toBeGreaterThanOrEqual(before);
    expect(stored!.createdAt.getTime()).toBeLessThanOrEqual(after);

    // Second insert returns false and does not overwrite
    const duplicate = await createCampaignGuideIfAbsent({
      id: "guide-other-id",
      campaignId,
      chapters: [{ chapterId: chId, sections: [{ id: "s2", kind: "dm-notes", text: "Overwrite attempt" }] }],
    });
    expect(duplicate).toBe(false);
    const afterDup = await loadCampaignGuide(campaignId);
    expect(afterDup).toEqual(stored);
  });

  it("TC-7 & TC-9: dry run writes nothing, apply backports exact matches idempotently, preserves existing guides/campaigns, handles race, rollback, and DM GET route", async () => {
    const now = new Date();
    const dmObjectId = new ObjectId();
    createdUserObjectIds.push(dmObjectId);
    const dmUserId = dmObjectId.toHexString();
    const dmEmail = `dm-${dmUserId}@example.com`;
    await (await getDatabase()).collection("users").insertOne({
      _id: dmObjectId,
      email: dmEmail,
      passwordHash: "unused",
      tokenVersion: 0,
      createdAt: now,
    });
    const tplId = `tpl-${randomUUID()}`;
    const noSectionsTplId = `tpl-nosec-${randomUUID()}`;
    const userOwnedTplId = `tpl-user-${randomUUID()}`;
    const invalidTplId = `tpl-invalid-${randomUUID()}`;

    const privateSectionText = "PRIVATE_GUIDE_PROSE_NEVER_PRINT";
    const sampleCampaignTitle = "PRIVATE_CAMPAIGN_TITLE_NEVER_PRINT";
    const sampleChapterTitle = "Chapter One Private";

    await seedTemplate({
      id: tplId,
      userId: GLOBAL_USER_ID,
      isGlobal: true,
      name: "Sectioned Template",
      moduleName: "MOD",
      chapters: [
        {
          id: randomUUID(),
          order: 1,
          title: sampleChapterTitle,
          sections: [
            { id: "sec-1", kind: "read-aloud", title: "Opening", text: privateSectionText },
            { id: "sec-2", kind: "dm-notes", text: "DM note" },
          ],
        },
        {
          id: randomUUID(),
          order: 2,
          title: "Chapter Two Unsectioned",
        },
      ],
      createdAt: now,
      updatedAt: now,
    });

    await seedTemplate({
      id: noSectionsTplId,
      userId: GLOBAL_USER_ID,
      isGlobal: true,
      name: "No Sections Template",
      moduleName: "MOD",
      chapters: [{ id: randomUUID(), order: 1, title: "Ch 1" }],
      createdAt: now,
      updatedAt: now,
    });

    await seedTemplate({
      id: userOwnedTplId,
      userId: dmUserId,
      isGlobal: false,
      name: "User Template",
      moduleName: "MOD",
      chapters: [
        {
          id: randomUUID(),
          order: 1,
          title: "Ch 1",
          sections: [{ id: "u1", kind: "dm-notes", text: "Private" }],
        },
      ],
      createdAt: now,
      updatedAt: now,
    });

    await seedTemplate({
      id: invalidTplId,
      userId: GLOBAL_USER_ID,
      isGlobal: true,
      name: "Invalid Sections Template",
      moduleName: "MOD",
      chapters: [
        {
          id: randomUUID(),
          order: 1,
          title: "Bad Chapter",
          sections: [{ id: "bad1", kind: "read-aloud", text: "x".repeat(5001) }],
        },
      ],
      createdAt: now,
      updatedAt: now,
    });

    const mkCampaign = (
      overrides: Partial<Campaign> & { id: string; chapters: Campaign["chapters"] },
    ): Campaign => ({
      userId: dmUserId,
      name: sampleCampaignTitle,
      moduleName: "MOD",
      partyIds: [],
      status: "active",
      notes: "DM personal notes",
      createdAt: now,
      updatedAt: now,
      ...overrides,
    });

    const exactId = `c-01-exact-${randomUUID()}`;
    const exactCh1Id = randomUUID();
    const exactCh2Id = randomUUID();
    const reorderedId = `c-02-reordered-${randomUUID()}`;
    const renamedId = `c-03-renamed-${randomUUID()}`;
    const deletedId = `c-04-deleted-${randomUUID()}`;
    const extraId = `c-05-extra-${randomUUID()}`;
    const existingGuideId = `c-06-existing-${randomUUID()}`;
    const existingGuideCh1 = randomUUID();
    const noTemplateId = `c-07-notpl-${randomUUID()}`;
    const missingTplId = `c-08-missingtpl-${randomUUID()}`;
    const userTplCmpId = `c-09-usertpl-${randomUUID()}`;
    const noSecCmpId = `c-10-nosec-${randomUUID()}`;
    const invalidSecCmpId = `c-11-invalid-${randomUUID()}`;
    const exactSecondId = `c-12-exact2-${randomUUID()}`;
    const exactSecondCh1Id = randomUUID();

    await seedCampaign(
      mkCampaign({
        id: exactId,
        templateId: tplId,
        chapters: [
          { id: exactCh1Id, order: 1, title: `  ${sampleChapterTitle}  ` },
          { id: exactCh2Id, order: 2, title: "Chapter Two Unsectioned" },
        ],
      }),
    );
    await seedCampaign(
      mkCampaign({
        id: exactSecondId,
        templateId: tplId,
        chapters: [
          { id: exactSecondCh1Id, order: 1, title: sampleChapterTitle },
          { id: randomUUID(), order: 2, title: "Chapter Two Unsectioned" },
        ],
      }),
    );
    await seedCampaign(
      mkCampaign({
        id: reorderedId,
        templateId: tplId,
        chapters: [
          { id: randomUUID(), order: 1, title: "Chapter Two Unsectioned" },
          { id: randomUUID(), order: 2, title: sampleChapterTitle },
        ],
      }),
    );
    await seedCampaign(
      mkCampaign({
        id: renamedId,
        templateId: tplId,
        chapters: [
          { id: randomUUID(), order: 1, title: "Renamed" },
          { id: randomUUID(), order: 2, title: "Chapter Two Unsectioned" },
        ],
      }),
    );
    await seedCampaign(
      mkCampaign({
        id: deletedId,
        templateId: tplId,
        chapters: [{ id: randomUUID(), order: 1, title: sampleChapterTitle }],
      }),
    );
    await seedCampaign(
      mkCampaign({
        id: extraId,
        templateId: tplId,
        chapters: [
          { id: randomUUID(), order: 1, title: sampleChapterTitle },
          { id: randomUUID(), order: 2, title: "Chapter Two Unsectioned" },
          { id: randomUUID(), order: 3, title: "Bonus Chapter" },
        ],
      }),
    );
    await seedCampaign(
      mkCampaign({
        id: existingGuideId,
        templateId: tplId,
        chapters: [
          { id: existingGuideCh1, order: 1, title: sampleChapterTitle },
          { id: randomUUID(), order: 2, title: "Chapter Two Unsectioned" },
        ],
      }),
    );
    await saveCampaignGuide({
      id: randomUUID(),
      campaignId: existingGuideId,
      chapters: [
        {
          chapterId: existingGuideCh1,
          sections: [{ id: "dm-orig", kind: "dm-notes", text: "Existing DM guide" }],
        },
      ],
      createdAt: now,
      updatedAt: now,
    });
    const preExistingGuideSnapshot = await loadCampaignGuide(existingGuideId);

    await seedCampaign(
      mkCampaign({
        id: noTemplateId,
        chapters: [{ id: randomUUID(), order: 1, title: "Custom" }],
      }),
    );
    await seedCampaign(
      mkCampaign({
        id: missingTplId,
        templateId: "non-existent-template",
        chapters: [{ id: randomUUID(), order: 1, title: "Ch 1" }],
      }),
    );
    await seedCampaign(
      mkCampaign({
        id: userTplCmpId,
        templateId: userOwnedTplId,
        chapters: [{ id: randomUUID(), order: 1, title: "Ch 1" }],
      }),
    );
    await seedCampaign(
      mkCampaign({
        id: noSecCmpId,
        templateId: noSectionsTplId,
        chapters: [{ id: randomUUID(), order: 1, title: "Ch 1" }],
      }),
    );
    await seedCampaign(
      mkCampaign({
        id: invalidSecCmpId,
        templateId: invalidTplId,
        chapters: [{ id: randomUUID(), order: 1, title: "Bad Chapter" }],
      }),
    );

    const db = await getDatabase();
    const campaignsBefore = await db
      .collection("campaigns")
      .find({ id: { $in: campaignIds } })
      .sort({ id: 1 })
      .toArray();

    // 1) Dry run writes nothing
    const dryReport = await runBackport({ apply: false });
    expect(dryReport.mode).toBe("dry-run");
    expect(dryReport.failed).toEqual([]);
    expect(dryReport.backported.map((b) => b.campaignId)).toEqual(
      expect.arrayContaining([exactId, exactSecondId]),
    );
    expect(await loadCampaignGuide(exactId)).toBeNull();
    expect(await loadCampaignGuide(exactSecondId)).toBeNull();

    const skipById = new Map(dryReport.skipped.map((s) => [s.campaignId, s.reason]));
    expect(skipById.get(reorderedId)).toBe("no-match");
    expect(skipById.get(renamedId)).toBe("no-match");
    expect(skipById.get(deletedId)).toBe("count-differs");
    expect(skipById.get(extraId)).toBe("count-differs");
    expect(skipById.get(existingGuideId)).toBe("guide-exists");
    expect(skipById.get(missingTplId)).toBe("template-not-found");
    expect(skipById.get(userTplCmpId)).toBe("template-not-found");
    expect(skipById.get(noSecCmpId)).toBe("template-no-sections");
    expect(skipById.get(invalidSecCmpId)).toBe("invalid-sections");
    // noTemplateId has no templateId so not in default cursor; verify via --campaign
    const noTplSingle = await runBackport({ apply: false, campaignId: noTemplateId });
    expect(noTplSingle.skipped).toEqual([{ campaignId: noTemplateId, reason: "no-template" }]);

    // 2) Apply creates guides only for exact matches
    const applyReport = await runBackport({ apply: true });
    expect(applyReport.mode).toBe("apply");
    expect(applyReport.failed).toEqual([]);
    expect(applyReport.backported.map((b) => b.campaignId)).toEqual(
      expect.arrayContaining([exactId, exactSecondId]),
    );

    const createdGuide = await loadCampaignGuide(exactId);
    expect(createdGuide).not.toBeNull();
    expect(createdGuide!.id).toBe(backportGuideId(exactId));
    expect(createdGuide!.createdAt.getTime()).toBe(createdGuide!.updatedAt.getTime());
    expect(createdGuide!.chapters).toEqual([
      {
        chapterId: exactCh1Id,
        sections: [
          { id: "sec-1", kind: "read-aloud", title: "Opening", text: privateSectionText },
          { id: "sec-2", kind: "dm-notes", text: "DM note" },
        ],
      },
    ]);

    // 3) Second apply is idempotent (guide-exists, no writes)
    const secondApply = await runBackport({ apply: true });
    expect(secondApply.backported.filter((b) => b.campaignId === exactId || b.campaignId === exactSecondId)).toEqual([]);
    const secondSkips = new Map(secondApply.skipped.map((s) => [s.campaignId, s.reason]));
    expect(secondSkips.get(exactId)).toBe("guide-exists");
    expect(secondSkips.get(exactSecondId)).toBe("guide-exists");

    // 4) Pre-existing guide and every campaigns document are unchanged
    expect(await loadCampaignGuide(existingGuideId)).toEqual(preExistingGuideSnapshot);
    const campaignsAfter = await db
      .collection("campaigns")
      .find({ id: { $in: campaignIds } })
      .sort({ id: 1 })
      .toArray();
    expect(campaignsAfter).toEqual(campaignsBefore);

    // 5) GET /api/campaigns/[id]/guide as DM returns the backported sections
    await addMember({
      id: randomUUID(),
      campaignId: exactId,
      userId: dmUserId,
      role: "dm",
      status: "active",
      history: [{ action: "active", by: dmUserId, at: now }],
    });
    const token = generateToken({ userId: dmUserId, email: dmEmail, tokenVersion: 0 });
    const req = new NextRequest(`http://localhost:3000/api/campaigns/${exactId}/guide`, {
      headers: { cookie: `auth-token=${token}` },
    });
    const res = await getGuideRoute(req, { params: Promise.resolve({ id: exactId }) });
    expect(res.status).toBe(200);
    const body = await res.json();
    expect(body.chapters).toEqual(createdGuide!.chapters);

    // 6) Concurrent insert race: guide inserted between loadCampaignGuide and createCampaignGuideIfAbsent is NOT overwritten
    const raceId = `c-13-race-${randomUUID()}`;
    const raceCh1 = randomUUID();
    await seedCampaign(
      mkCampaign({
        id: raceId,
        templateId: tplId,
        chapters: [
          { id: raceCh1, order: 1, title: sampleChapterTitle },
          { id: randomUUID(), order: 2, title: "Chapter Two Unsectioned" },
        ],
      }),
    );
    const realLoad = campaignGuideRepo.loadCampaignGuide;
    jest.spyOn(campaignGuideRepo, "loadCampaignGuide").mockImplementation(async (cid) => {
      if (cid === raceId) {
        // Simulate DM creating guide right after check
        await saveCampaignGuide({
          id: "dm-concurrent-guide",
          campaignId: raceId,
          chapters: [{ chapterId: raceCh1, sections: [{ id: "race-1", kind: "dm-notes", text: "DM won race" }] }],
          createdAt: new Date(),
          updatedAt: new Date(),
        });
        return null;
      }
      return realLoad(cid);
    });
    const raceReport = await runBackport({ apply: true, campaignId: raceId });
    expect(raceReport.skipped).toEqual([{ campaignId: raceId, reason: "guide-exists" }]);
    const raceGuide = await realLoad(raceId);
    expect(raceGuide?.id).toBe("dm-concurrent-guide");
    expect(raceGuide?.chapters[0].sections[0].text).toBe("DM won race");

    // 7) TC-9: Rollback filter removes unedited backport guide only, keeping edited one
    await new Promise((r) => setTimeout(r, 15));
    await saveGuideChapter(exactSecondId, exactSecondCh1Id, [
      { id: "dm-edit", kind: "dm-notes", text: "DM edited this guide" },
    ]);
    await db.collection("campaignGuides").deleteMany({
      id: /^guide-backport-/,
      $expr: { $eq: ["$createdAt", "$updatedAt"] },
    });
    expect(await realLoad(exactId)).toBeNull();
    expect(await realLoad(exactSecondId)).not.toBeNull();
    expect(await realLoad(existingGuideId)).not.toBeNull();
  });

  it("TC-8: parseArgs, runCli env guard, --help, --json, failure isolation, unknown --campaign, and output hygiene", async () => {
    // parseArgs valid cases
    expect(parseArgs([])).toEqual({ apply: false, json: false, help: false });
    expect(parseArgs(["--apply", "--campaign", "c-1", "--json"])).toEqual({
      apply: true,
      campaignId: "c-1",
      json: true,
      help: false,
    });
    expect(parseArgs(["--help"])).toEqual({ apply: false, json: false, help: true });

    // parseArgs error cases
    expect(() => parseArgs(["--unknown"])).toThrow(UsageError);
    expect(() => parseArgs(["--campaign"])).toThrow(UsageError);
    expect(() => parseArgs(["--campaign", "--apply"])).toThrow(UsageError);
    expect(() => parseArgs(["--campaign", "a", "--campaign", "b"])).toThrow(UsageError);
    expect(() => parseArgs(["positional"])).toThrow(UsageError);

    // --help returns 0 without env and without connecting
    const getDbSpy = jest.spyOn(dbModule, "getDatabase");
    const helpIo = makeIo();
    expect(await runCli(["--help"], {}, helpIo.io)).toBe(0);
    expect(helpIo.out.join("\n")).toContain("--apply");
    expect(getDbSpy).not.toHaveBeenCalled();

    // Missing MONGODB_URI / MONGODB_DB exits 1 naming the missing vars before connecting
    const missingIo = makeIo();
    expect(await runCli([], {}, missingIo.io)).toBe(1);
    expect(missingIo.err.join("\n")).toContain("MONGODB_URI");
    expect(missingIo.err.join("\n")).toContain("MONGODB_DB");
    expect(getDbSpy).not.toHaveBeenCalled();
    getDbSpy.mockRestore();

    const envWithCreds = {
      MONGODB_URI: "mongodb://secretUser:superSecretPass@localhost:27017/mydb?authSource=admin",
      MONGODB_DB: process.env.MONGODB_DB || "session-combat-test",
    };

    // Unknown --campaign exits 1
    const unknownIo = makeIo();
    const unknownId = `missing-${randomUUID()}`;
    expect(await runCli(["--campaign", unknownId], envWithCreds, unknownIo.io)).toBe(1);
    expect(unknownIo.out[0]).toBe(`Target: localhost:27017, database ${envWithCreds.MONGODB_DB}`);
    const unknownCombined = [...unknownIo.out, ...unknownIo.err].join("\n");
    expect(unknownCombined).toContain("campaign-not-found");
    expect(unknownCombined).not.toContain("secretUser");
    expect(unknownCombined).not.toContain("superSecretPass");

    // Seed a campaign with sensitive names/titles/text and verify report hygiene in text and --json modes
    const now = new Date();
    const tplId = `tpl-hygiene-${randomUUID()}`;
    const cmpOkId = `c-hyg-1-${randomUUID()}`;
    const cmpFailId = `c-hyg-2-${randomUUID()}`;
    await seedTemplate({
      id: tplId,
      userId: GLOBAL_USER_ID,
      isGlobal: true,
      name: "HYGIENE_TPL_NAME",
      moduleName: "MOD",
      chapters: [
        {
          id: randomUUID(),
          order: 1,
          title: "HYGIENE_CHAPTER_TITLE",
          sections: [{ id: "h1", kind: "read-aloud", text: "HYGIENE_SECTION_TEXT" }],
        },
      ],
      createdAt: now,
      updatedAt: now,
    });
    for (const cid of [cmpOkId, cmpFailId]) {
      await seedCampaign({
        id: cid,
        userId: randomUUID(),
        name: "HYGIENE_CAMPAIGN_NAME",
        moduleName: "MOD",
        templateId: tplId,
        chapters: [{ id: randomUUID(), order: 1, title: "HYGIENE_CHAPTER_TITLE" }],
        partyIds: [],
        status: "active",
        notes: "",
        createdAt: now,
        updatedAt: now,
      });
    }

    // --json dry run outputs valid JSON and leaks no secrets
    const jsonIo = makeIo();
    expect(await runCli(["--campaign", cmpOkId, "--json"], envWithCreds, jsonIo.io)).toBe(0);
    const parsed = JSON.parse(jsonIo.out.join("\n"));
    expect(parsed.mode).toBe("dry-run");
    expect(parsed.backported).toEqual([{ campaignId: cmpOkId, chapters: 1, sections: 1 }]);
    const jsonCombined = [...jsonIo.out, ...jsonIo.err].join("\n");
    for (const forbidden of [
      "secretUser",
      "superSecretPass",
      "HYGIENE_CAMPAIGN_NAME",
      "HYGIENE_CHAPTER_TITLE",
      "HYGIENE_SECTION_TEXT",
      "HYGIENE_TPL_NAME",
    ]) {
      expect(jsonCombined).not.toContain(forbidden);
    }

    // Failure isolation: throw on cmpFailId write, verify cmpOkId still succeeds and exit code is 1
    const realCreate = campaignGuideRepo.createCampaignGuideIfAbsent;
    jest.spyOn(campaignGuideRepo, "createCampaignGuideIfAbsent").mockImplementation(async (guide) => {
      if (guide.campaignId === cmpFailId) {
        throw new Error("simulated write failure");
      }
      return realCreate(guide);
    });
    const failIo = makeIo();
    expect(await runCli(["--apply"], envWithCreds, failIo.io)).toBe(1);
    expect(await loadCampaignGuide(cmpOkId)).not.toBeNull();
    expect(await loadCampaignGuide(cmpFailId)).toBeNull();
    expect(failIo.out.join("\n")).toContain(`FAILED   ${cmpFailId} error=simulated write failure`);
  });
});
