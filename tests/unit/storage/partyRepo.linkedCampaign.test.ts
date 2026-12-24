/**
 * @jest-environment node
 */
import { withLinkedCampaignIds } from "@/lib/storage/partyRepo";
import { getDatabase } from "@/lib/db";
import { Party } from "@/lib/types";

jest.mock("@/lib/db", () => ({ getDatabase: jest.fn() }));

function mockCampaigns(campaigns: Array<{ id: string; partyIds?: string[] }>) {
  const find = jest.fn(() => ({ toArray: jest.fn().mockResolvedValue(campaigns) }));
  jest.mocked(getDatabase).mockResolvedValue({ collection: () => ({ find }) } as never);
  return find;
}

const party = (id: string, campaignId?: string): Party => ({
  id,
  userId: "u1",
  name: id,
  members: [],
  createdAt: new Date(0),
  updatedAt: new Date(0),
  ...(campaignId ? { campaignId } : {}),
});

describe("withLinkedCampaignIds", () => {
  beforeEach(() => jest.clearAllMocks());

  it("T1: sets campaignId from partyIds", async () => {
    mockCampaigns([{ id: "c1", partyIds: ["p1"] }]);
    const [result] = await withLinkedCampaignIds([party("p1")]);
    expect(result.campaignId).toBe("c1");
  });

  it("T2: keeps the stored value for a campaign without partyIds", async () => {
    const find = mockCampaigns([{ id: "c1" }]);
    const [result] = await withLinkedCampaignIds([party("p1", "c1")]);
    expect(result.campaignId).toBe("c1");
    // Unmigrated campaigns are only found by the stored id.
    expect(find).toHaveBeenCalledWith({
      $or: [{ partyIds: { $in: ["p1"] } }, { id: { $in: ["c1"] } }],
    });
  });

  it.each([
    ["deleted campaign", []],
    ["campaign not containing the party", [{ id: "c1", partyIds: [] }]],
  ])("T3: drops a stale stored value (%s)", async (_label, campaigns) => {
    mockCampaigns(campaigns);
    const [result] = await withLinkedCampaignIds([party("p1", "c1")]);
    expect(result).not.toHaveProperty("campaignId");
  });

  it("T4: prefers the stored value among several links, else the lowest id", async () => {
    mockCampaigns([
      { id: "c2", partyIds: ["p1", "p2"] },
      { id: "c1", partyIds: ["p1", "p2"] },
    ]);
    const [stored, unstored] = await withLinkedCampaignIds([party("p1", "c2"), party("p2")]);
    expect(stored.campaignId).toBe("c2");
    expect(unstored.campaignId).toBe("c1");
  });

  it("T5: issues one query regardless of party count, and none for no parties", async () => {
    const find = mockCampaigns([]);
    await withLinkedCampaignIds([]);
    expect(find).not.toHaveBeenCalled();
    await withLinkedCampaignIds([party("p1")]);
    expect(find).toHaveBeenCalledTimes(1);
    find.mockClear();
    await withLinkedCampaignIds(Array.from({ length: 50 }, (_, i) => party(`p${i}`)));
    expect(find).toHaveBeenCalledTimes(1);
  });

  it("does not mutate its input", async () => {
    mockCampaigns([{ id: "c1", partyIds: ["p1"] }]);
    const input = party("p1");
    await withLinkedCampaignIds([input]);
    expect(input).not.toHaveProperty("campaignId");
  });
});
