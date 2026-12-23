/**
 * @jest-environment node
 */
import * as partyRepo from "@/lib/storage/partyRepo";
import * as membershipRepo from "@/lib/storage/membershipRepo";
import { getDatabase } from "@/lib/db";

jest.mock("@/lib/db", () => ({ getDatabase: jest.fn() }));

const UNMIGRATED = { id: "camp-1" };
const ONLY_IF_UNMIGRATED = { id: "camp-1", partyIds: { $exists: false } };

let findOne: jest.Mock;

// Another request migrates the campaign between our read and our write.
function mockRacedDb() {
  const updateOne = jest.fn().mockResolvedValueOnce({ matchedCount: 0 }).mockResolvedValue({ matchedCount: 1 });
  const collection = {
    findOne: (findOne = jest.fn().mockResolvedValue(UNMIGRATED)),
    find: jest.fn(() => ({ toArray: jest.fn().mockResolvedValue([{ id: "legacy-1", members: [] }]) })),
    updateOne,
  };
  jest.mocked(getDatabase).mockResolvedValue({ collection: () => collection } as never);
  return updateOne;
}

describe("legacy partyIds migration race", () => {
  beforeEach(() => {
    jest.spyOn(membershipRepo, "getMember").mockResolvedValue({ role: "dm", status: "active" } as never);
  });

  afterEach(() => jest.restoreAllMocks());

  it("adds with $addToSet instead of overwriting a concurrent migration", async () => {
    const updateOne = mockRacedDb();
    await partyRepo.addPartyToCampaign("camp-1", "new-party", "dm");
    expect(updateOne.mock.calls).toEqual([
      [ONLY_IF_UNMIGRATED, { $set: { partyIds: ["legacy-1", "new-party"] } }],
      [{ id: "camp-1" }, { $addToSet: { partyIds: "new-party" } }],
    ]);
  });

  it("removes with $pull instead of overwriting a concurrent migration", async () => {
    const updateOne = mockRacedDb();
    await partyRepo.removePartyFromCampaign("camp-1", "legacy-1", "dm");
    expect(updateOne.mock.calls).toEqual([
      [ONLY_IF_UNMIGRATED, { $set: { partyIds: [] } }],
      [{ id: "camp-1" }, { $pull: { partyIds: "legacy-1" } }],
    ]);
  });

  it("lazy migration on read returns the winning list without overwriting it", async () => {
    const updateOne = mockRacedDb();
    findOne.mockResolvedValueOnce(UNMIGRATED).mockResolvedValue({ id: "camp-1", partyIds: [] });
    await expect(partyRepo.loadPartiesByCampaign("camp-1")).resolves.toEqual([]);
    expect(updateOne.mock.calls).toEqual([[ONLY_IF_UNMIGRATED, { $set: { partyIds: ["legacy-1"] } }]]);
  });
});
