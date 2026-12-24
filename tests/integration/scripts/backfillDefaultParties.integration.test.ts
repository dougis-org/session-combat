import type { Collection, Db } from "mongodb";
import { backfillDefaultParties } from "../../../lib/scripts/backfillDefaultParties";
import { getDatabase, closeDatabase } from "../../../lib/db";
import type { Campaign, Party } from "../../../lib/types";

const TEST_MARKER_FIELD = "__backfillTestRun";
const TEST_MARKER_VALUE = `test-${Date.now()}-${require("crypto").randomBytes(3).toString("hex")}`;

let db: Db;
let campaigns: Collection<Campaign>;
let parties: Collection<Party>;

beforeAll(async () => {
  db = await getDatabase();
  campaigns = db.collection<Campaign>("campaigns");
  parties = db.collection<Party>("parties");
});

afterAll(async () => {
  await closeDatabase();
});

afterEach(async () => {
  const marked = await campaigns
    .find({ [TEST_MARKER_FIELD]: TEST_MARKER_VALUE })
    .toArray();
  const campaignIds = marked.map((c) => c.id);
  const partyIds = marked.flatMap((c) => c.partyIds ?? []);
  await campaigns.deleteMany({ [TEST_MARKER_FIELD]: TEST_MARKER_VALUE });
  if (campaignIds.length > 0) {
    await parties.deleteMany({
      $or: [{ campaignId: { $in: campaignIds } }, { id: { $in: partyIds } }],
    });
  }
});

function seedCampaign(overrides: Partial<Campaign> = {}): Promise<Campaign> {
  const campaign: Campaign & { [TEST_MARKER_FIELD]?: string } = {
    id: crypto.randomUUID(),
    userId: crypto.randomUUID(),
    name: "Test Campaign",
    moduleName: "",
    chapters: [],
    partyIds: [],
    status: "active",
    notes: "",
    createdAt: new Date("2020-01-01"),
    updatedAt: new Date("2020-01-01"),
    [TEST_MARKER_FIELD]: TEST_MARKER_VALUE,
    ...overrides,
  };
  return campaigns
    .insertOne(campaign as Campaign & { _id?: unknown })
    .then(() => campaign);
}

function seedParty(userId: string, campaignId?: string): Promise<string> {
  const party: Party = {
    id: crypto.randomUUID(),
    userId,
    name: "Existing Party",
    description: "",
    members: [],
    ...(campaignId ? { campaignId } : {}),
    createdAt: new Date(),
    updatedAt: new Date(),
  };
  return parties.insertOne(party as Party & { _id?: unknown }).then(() => party.id);
}

// A campaign that predates campaigns.partyIds.
function seedUnmigratedCampaign(): Promise<Campaign> {
  return seedCampaign({ partyIds: undefined as unknown as string[] }).then(async (c) => {
    await campaigns.updateOne({ id: c.id }, { $unset: { partyIds: "" } });
    return c;
  });
}

async function linkedParties(campaignId: string): Promise<Party[]> {
  const campaign = await campaigns.findOne({ id: { $eq: campaignId } });
  return parties.find({ id: { $in: campaign?.partyIds ?? [] } }).toArray();
}

describe("backfillDefaultParties", () => {
  it("creates and links a default Main Party for a campaign with no party", async () => {
    const campaign = await seedCampaign();

    await backfillDefaultParties();

    const linked = await linkedParties(campaign.id);
    expect(linked).toHaveLength(1);
    expect(linked[0]).toMatchObject({
      userId: campaign.userId,
      name: "Main Party",
      description: "",
      members: [],
    });
    expect(linked[0]).not.toHaveProperty("campaignId");
  });

  it("backfills a campaign whose partyIds only names a deleted party", async () => {
    const campaign = await seedCampaign({ partyIds: [crypto.randomUUID()] });

    await backfillDefaultParties();

    expect((await linkedParties(campaign.id)).map((p) => p.name)).toEqual(["Main Party"]);
  });

  it("does not touch a campaign that has a party in partyIds", async () => {
    const userId = crypto.randomUUID();
    const partyId = await seedParty(userId);
    const campaign = await seedCampaign({ userId, partyIds: [partyId] });

    await backfillDefaultParties();

    expect((await linkedParties(campaign.id)).map((p) => p.name)).toEqual(["Existing Party"]);
  });

  it("does not touch an unmigrated campaign with a party linked by campaignId", async () => {
    const campaign = await seedUnmigratedCampaign();
    await seedParty(campaign.userId, campaign.id);
    const before = await campaigns.find({ id: campaign.id }).toArray();

    await backfillDefaultParties();

    expect(await parties.find({ campaignId: campaign.id }).toArray()).toHaveLength(1);
    expect(await campaigns.find({ id: campaign.id }).toArray()).toEqual(before);
  });

  it("links an unmigrated campaign through partyIds", async () => {
    const campaign = await seedUnmigratedCampaign();

    await backfillDefaultParties();

    const linked = await linkedParties(campaign.id);
    expect(linked.map((p) => p.name)).toEqual(["Main Party"]);
    expect(linked[0]).not.toHaveProperty("campaignId");
  });

  it("discards its party when an unmigrated campaign is migrated during the run", async () => {
    const campaign = await seedUnmigratedCampaign();
    const proto = Object.getPrototypeOf(parties) as { insertOne: typeof parties.insertOne };
    const realInsertOne = proto.insertOne;
    let mine: string | undefined;
    const insertSpy = jest.spyOn(proto, "insertOne").mockImplementation(async function (
      this: Collection<Party>,
      party: Party & { _id?: unknown }
    ) {
      if (party.userId === campaign.userId) {
        mine = party.id;
        await campaigns.updateOne({ id: { $eq: campaign.id } }, { $set: { partyIds: [] } });
      }
      return realInsertOne.call(this, party);
    });

    try {
      await backfillDefaultParties();
    } finally {
      insertSpy.mockRestore();
    }

    expect(await linkedParties(campaign.id)).toEqual([]);
    expect(await parties.findOne({ id: { $eq: mine } })).toBeNull();
  });

  it("ignores a stale campaignId when the campaign's partyIds is empty", async () => {
    const campaign = await seedCampaign();
    await seedParty(campaign.userId, campaign.id);

    await backfillDefaultParties();

    expect((await linkedParties(campaign.id)).map((p) => p.name)).toEqual(["Main Party"]);
  });

  it("is idempotent — second run creates no additional party", async () => {
    const campaign = await seedCampaign();

    await backfillDefaultParties();
    const { backfilled } = await backfillDefaultParties();

    expect(await linkedParties(campaign.id)).toHaveLength(1);
    expect(backfilled).toBe(0);
  });

  it("discards its party when the campaign gained one during the run", async () => {
    const campaign = await seedCampaign();
    const otherId = await seedParty(campaign.userId);
    const proto = Object.getPrototypeOf(parties) as { insertOne: typeof parties.insertOne };
    const realInsertOne = proto.insertOne;
    let mine: string | undefined;
    const insertSpy = jest.spyOn(proto, "insertOne").mockImplementation(async function (
      this: Collection<Party>,
      party: Party & { _id?: unknown }
    ) {
      if (party.userId === campaign.userId) {
        mine = party.id;
        await campaigns.updateOne({ id: { $eq: campaign.id } }, { $addToSet: { partyIds: otherId } });
      }
      return realInsertOne.call(this, party);
    });

    try {
      await backfillDefaultParties();
    } finally {
      insertSpy.mockRestore();
    }

    expect((await linkedParties(campaign.id)).map((p) => p.id)).toEqual([otherId]);
    expect(await parties.findOne({ id: { $eq: mine } })).toBeNull();
  });

  it("leaves no dangling id when the link applies but reports an error", async () => {
    const campaign = await seedCampaign();
    const proto = Object.getPrototypeOf(parties) as Collection<Party>;
    const realUpdateOne = proto.updateOne;
    const updateSpy = jest.spyOn(proto, "updateOne").mockImplementation(async function (this: Collection<Party>, ...args) {
      const result = await realUpdateOne.apply(this, args);
      if ((args[0] as { id?: string }).id === campaign.id && "$addToSet" in args[1]) {
        throw new Error("write concern failed");
      }
      return result;
    });

    try {
      await backfillDefaultParties();
    } finally {
      updateSpy.mockRestore();
    }

    expect((await campaigns.find({ id: campaign.id }).toArray())[0].partyIds).toEqual([]);
    expect(await parties.find({ userId: campaign.userId }).toArray()).toHaveLength(0);
  });

  it("skips a campaign that may still be in the middle of being created", async () => {
    const campaign = await seedCampaign({ partyIds: [crypto.randomUUID()], createdAt: new Date() });

    await backfillDefaultParties();

    expect(await parties.find({ userId: campaign.userId }).toArray()).toHaveLength(0);
  });

  it("names the orphaned party and keeps the link error when cleanup fails", async () => {
    const campaign = await seedCampaign();
    const proto = Object.getPrototypeOf(parties) as Collection<Party>;
    const realUpdateOne = proto.updateOne;
    const linkError = new Error("link failed");
    const updateSpy = jest.spyOn(proto, "updateOne").mockImplementation(function (this: Collection<Party>, ...args) {
      return (args[0] as { id?: string }).id === campaign.id && "$addToSet" in args[1]
        ? Promise.reject(linkError)
        : realUpdateOne.apply(this, args);
    });
    const deleteSpy = jest.spyOn(proto, "deleteOne").mockRejectedValue(new Error("delete failed"));
    const errorSpy = jest.spyOn(console, "error").mockImplementation(() => {});

    try {
      const result = await backfillDefaultParties();

      expect(result.failed).toBeGreaterThanOrEqual(1);
      const [orphan] = await parties.find({ userId: campaign.userId }).toArray();
      const logged = errorSpy.mock.calls.map((call) => String(call[0])).join("\n");
      expect(logged).toContain(orphan.id);
      expect(errorSpy.mock.calls.map((call) => call[1])).toContain(linkError);
    } finally {
      updateSpy.mockRestore();
      deleteSpy.mockRestore();
      errorSpy.mockRestore();
      await parties.deleteMany({ userId: campaign.userId });
    }
  });

  it("continues past a failed insert and reports it in the summary", async () => {
    const first = await seedCampaign();
    const second = await seedCampaign();

    // `db.collection()` returns a new Collection instance per call, so the spy
    // must live on the shared prototype to intercept the script's own internally
    // created `parties` collection object. Capture the *unbound* original so it
    // can be invoked with whatever `this` the mock implementation receives at
    // call time, rather than being pinned to the test's own `parties` instance.
    const proto = Object.getPrototypeOf(parties) as {
      insertOne: typeof parties.insertOne;
    };
    const realInsertOne = proto.insertOne;
    const insertSpy = jest
      .spyOn(proto, "insertOne")
      .mockImplementation(function (
        this: Collection<Party>,
        party: Party & { _id?: unknown }
      ) {
        if (party.userId === first.userId) {
          throw new Error("simulated insert failure");
        }
        return realInsertOne.call(this, party);
      });

    try {
      const result = await backfillDefaultParties();

      expect(result.failed).toBeGreaterThanOrEqual(1);
      expect(await linkedParties(second.id)).toHaveLength(1);
    } finally {
      insertSpy.mockRestore();
    }
  });
});
