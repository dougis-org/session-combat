/**
 * @jest-environment node
 */
import { GET, POST } from "@/app/api/parties/route";
import { GET as GET_ONE, PUT } from "@/app/api/parties/[id]/route";
import * as partyRepo from "@/lib/storage/partyRepo";
import { MOCK_AUTH, makeRouteRequest, mockAuthState } from "@/tests/unit/helpers/route.test.helpers";

jest.mock("@/lib/middleware", () => require("@/tests/unit/helpers/route.test.helpers").createMockMiddleware());
jest.mock("@/lib/storage/partyRepo", () => ({
  loadParties: jest.fn(),
  saveParty: jest.fn(),
  isActiveDm: jest.fn(),
  canAddToCampaignParty: jest.fn(),
  addPartyToCampaign: jest.fn(),
  reassignPartyCampaign: jest.fn(),
  getLinkedCampaignIds: jest.fn(),
  withLinkedCampaignIds: jest.fn(),
}));

const repo = jest.mocked(partyRepo);
const URL = "http://localhost/api/parties";
const PARTY = { id: "party-123", userId: "user-123", name: "A", description: "", members: [] };
const params = { params: Promise.resolve({ id: "party-123" }) };

describe("T6: party responses carry the live campaignId", () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockAuthState.payload = MOCK_AUTH;
    repo.loadParties.mockResolvedValue([PARTY] as never);
    repo.getLinkedCampaignIds.mockResolvedValue(["camp-1"]);
    repo.isActiveDm.mockResolvedValue(true);
    repo.withLinkedCampaignIds.mockImplementation(async (parties) =>
      parties.map((p) => ({ ...p, campaignId: "camp-1" }))
    );
  });

  it("list", async () => {
    const res = await GET(makeRouteRequest(URL, "GET"));
    expect((await res.json())[0].campaignId).toBe("camp-1");
  });

  it("get", async () => {
    const res = await GET_ONE(makeRouteRequest(`${URL}/party-123`, "GET"), params);
    expect((await res.json()).campaignId).toBe("camp-1");
  });

  it("create, without saving the derived value", async () => {
    const res = await POST(makeRouteRequest(URL, "POST", { name: "New", characterIds: [] }));
    expect((await res.json()).campaignId).toBe("camp-1");
    expect(repo.saveParty.mock.calls[0][0]).not.toHaveProperty("campaignId");
  });

  it("update, without saving the derived value", async () => {
    const res = await PUT(makeRouteRequest(`${URL}/party-123`, "PUT", { name: "Renamed" }), params);
    expect((await res.json()).campaignId).toBe("camp-1");
    expect(repo.saveParty.mock.calls[0][0]).not.toHaveProperty("campaignId");
  });

  it("still reports a successful write when derivation fails afterwards", async () => {
    const error = jest.spyOn(console, "error").mockImplementation(() => {});
    repo.withLinkedCampaignIds.mockRejectedValue(new Error("db down"));

    const created = await POST(makeRouteRequest(URL, "POST", { name: "New", characterIds: [] }));
    const updated = await PUT(makeRouteRequest(`${URL}/party-123`, "PUT", { name: "Renamed" }), params);

    expect(created.status).toBe(201);
    expect(updated.status).toBe(200);
    error.mockRestore();
  });

  it("returns the requested link when derivation fails after linking", async () => {
    const error = jest.spyOn(console, "error").mockImplementation(() => {});
    repo.withLinkedCampaignIds.mockRejectedValue(new Error("db down"));

    const created = await POST(makeRouteRequest(URL, "POST", { name: "New", characterIds: [], campaignId: "camp-1" }));

    expect((await created.json()).campaignId).toBe("camp-1");
    error.mockRestore();
  });
});
