/**
 * @jest-environment node
 */
import { NextResponse } from "next/server";
import { GET } from "@/app/api/campaigns/[id]/guide/route";
import { assertCampaignAccess } from "@/lib/utils/campaign";
import { loadCampaignGuide } from "@/lib/storage/campaignGuideRepo";
import {
  MOCK_AUTH,
  makeRouteRequest,
  mockAuthState,
} from "@/tests/unit/helpers/route.test.helpers";

jest.mock("@/lib/middleware", () =>
  require("@/tests/unit/helpers/route.test.helpers").createMockMiddleware(),
);
jest.mock("@/lib/utils/campaign", () => ({ assertCampaignAccess: jest.fn() }));
jest.mock("@/lib/storage/campaignGuideRepo", () => ({ loadCampaignGuide: jest.fn() }));

const mockedAssertAccess = jest.mocked(assertCampaignAccess);
const mockedLoadGuide = jest.mocked(loadCampaignGuide);

const CAMPAIGN_ID = "camp-1";
const BASE_URL = `http://localhost/api/campaigns/${CAMPAIGN_ID}/guide`;
const PARAMS = Promise.resolve({ id: CAMPAIGN_ID });

const MOCK_CAMPAIGN = {
  id: CAMPAIGN_ID,
  userId: MOCK_AUTH.userId,
  name: "Test Campaign",
  moduleName: "Mod",
  chapters: [
    { id: "ch-1", title: "Ch 1", order: 0 },
    { id: "ch-2", title: "Ch 2", order: 1 },
  ],
  partyIds: [],
  status: "active" as const,
  notes: "",
  createdAt: new Date("2026-01-01"),
  updatedAt: new Date("2026-01-01"),
};

describe("GET /api/campaigns/[id]/guide", () => {
  it("enforces auth, DM-only 404, empty fallback, orphan filtering, and 500 handling", async () => {
    jest.clearAllMocks();
    mockAuthState.payload = null;
    expect((await GET(makeRouteRequest(BASE_URL, "GET"), { params: PARAMS })).status).toBe(401);

    mockAuthState.payload = MOCK_AUTH;
    mockedAssertAccess.mockResolvedValueOnce(
      NextResponse.json({ error: "Campaign not found" }, { status: 404 }),
    );
    const accessRes = await GET(makeRouteRequest(BASE_URL, "GET"), { params: PARAMS });
    expect(accessRes.status).toBe(404);
    expect(await accessRes.json()).toEqual({ error: "Campaign not found" });

    mockedAssertAccess.mockResolvedValueOnce({ campaign: MOCK_CAMPAIGN, role: "player" });
    const playerRes = await GET(makeRouteRequest(BASE_URL, "GET"), { params: PARAMS });
    expect(playerRes.status).toBe(404);
    expect(await playerRes.json()).toEqual({ error: "Campaign not found" });
    expect(mockedLoadGuide).not.toHaveBeenCalled();

    mockedAssertAccess.mockResolvedValue({ campaign: MOCK_CAMPAIGN, role: "dm" });
    mockedLoadGuide.mockResolvedValueOnce(null);
    const emptyRes = await GET(makeRouteRequest(BASE_URL, "GET"), { params: PARAMS });
    expect(emptyRes.status).toBe(200);
    expect(await emptyRes.json()).toEqual({ chapters: [] });

    mockedLoadGuide.mockResolvedValueOnce({
      id: "g-1",
      campaignId: CAMPAIGN_ID,
      chapters: [
        { chapterId: "ch-2", sections: [{ id: "sec-2", kind: "read-aloud", text: "Chapter 2 intro." }] },
        { chapterId: "ch-deleted", sections: [{ id: "sec-del", kind: "dm-notes", text: "Orphaned note." }] },
        { chapterId: "ch-1", sections: [{ id: "sec-1", kind: "handout", title: "Map", text: "North road." }] },
      ],
      createdAt: new Date("2026-01-01"),
      updatedAt: new Date("2026-01-01"),
    });
    const okRes = await GET(makeRouteRequest(BASE_URL, "GET"), { params: PARAMS });
    expect(okRes.status).toBe(200);
    expect(await okRes.json()).toEqual({
      chapters: [
        { chapterId: "ch-2", sections: [{ id: "sec-2", kind: "read-aloud", text: "Chapter 2 intro." }] },
        { chapterId: "ch-1", sections: [{ id: "sec-1", kind: "handout", title: "Map", text: "North road." }] },
      ],
    });

    const errSpy = jest.spyOn(console, "error").mockImplementation();
    mockedLoadGuide.mockRejectedValueOnce(new Error("boom"));
    const errRes = await GET(makeRouteRequest(BASE_URL, "GET"), { params: PARAMS });
    expect(errRes.status).toBe(500);
    expect(await errRes.json()).toEqual({ error: "Failed to fetch campaign guide" });
    errSpy.mockRestore();
  });
});
