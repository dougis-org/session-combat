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
jest.mock("@/lib/utils/campaign", () => ({
  assertCampaignAccess: jest.fn(),
}));
jest.mock("@/lib/storage/campaignGuideRepo", () => ({
  loadCampaignGuide: jest.fn(),
}));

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

beforeEach(() => {
  jest.clearAllMocks();
  mockAuthState.payload = MOCK_AUTH;
});

describe("GET /api/campaigns/[id]/guide", () => {
  it("returns 401 when unauthenticated", async () => {
    mockAuthState.payload = null;
    const res = await GET(makeRouteRequest(BASE_URL, "GET"), { params: PARAMS });
    expect(res.status).toBe(401);
  });

  it("returns access error response when assertCampaignAccess rejects", async () => {
    mockedAssertAccess.mockResolvedValue(
      NextResponse.json({ error: "Campaign not found" }, { status: 404 }),
    );
    const res = await GET(makeRouteRequest(BASE_URL, "GET"), { params: PARAMS });
    expect(res.status).toBe(404);
    expect(await res.json()).toEqual({ error: "Campaign not found" });
  });

  it("returns strict 404 { error: 'Campaign not found' } when role is not dm", async () => {
    mockedAssertAccess.mockResolvedValue({
      campaign: MOCK_CAMPAIGN,
      role: "player",
    });
    const res = await GET(makeRouteRequest(BASE_URL, "GET"), { params: PARAMS });
    expect(res.status).toBe(404);
    expect(await res.json()).toEqual({ error: "Campaign not found" });
    expect(mockedLoadGuide).not.toHaveBeenCalled();
  });

  it("returns 200 { chapters: [] } when no guide document exists", async () => {
    mockedAssertAccess.mockResolvedValue({
      campaign: MOCK_CAMPAIGN,
      role: "dm",
    });
    mockedLoadGuide.mockResolvedValue(null);

    const res = await GET(makeRouteRequest(BASE_URL, "GET"), { params: PARAMS });
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ chapters: [] });
  });

  it("returns guide chapters in stored order and filters out orphaned chapter IDs", async () => {
    mockedAssertAccess.mockResolvedValue({
      campaign: MOCK_CAMPAIGN,
      role: "dm",
    });
    mockedLoadGuide.mockResolvedValue({
      id: "g-1",
      campaignId: CAMPAIGN_ID,
      chapters: [
        {
          chapterId: "ch-2",
          sections: [{ id: "sec-2", kind: "read-aloud", text: "Chapter 2 intro." }],
        },
        {
          chapterId: "ch-deleted",
          sections: [{ id: "sec-del", kind: "dm-notes", text: "Orphaned note." }],
        },
        {
          chapterId: "ch-1",
          sections: [{ id: "sec-1", kind: "handout", title: "Map", text: "North road." }],
        },
      ],
      createdAt: new Date("2026-01-01"),
      updatedAt: new Date("2026-01-01"),
    });

    const res = await GET(makeRouteRequest(BASE_URL, "GET"), { params: PARAMS });
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({
      chapters: [
        {
          chapterId: "ch-2",
          sections: [{ id: "sec-2", kind: "read-aloud", text: "Chapter 2 intro." }],
        },
        {
          chapterId: "ch-1",
          sections: [{ id: "sec-1", kind: "handout", title: "Map", text: "North road." }],
        },
      ],
    });
  });

  it("returns 500 on unexpected error without leaking guide data", async () => {
    const errSpy = jest.spyOn(console, "error").mockImplementation();
    mockedAssertAccess.mockResolvedValue({
      campaign: MOCK_CAMPAIGN,
      role: "dm",
    });
    mockedLoadGuide.mockRejectedValue(new Error("boom"));

    const res = await GET(makeRouteRequest(BASE_URL, "GET"), { params: PARAMS });
    expect(res.status).toBe(500);
    expect(await res.json()).toEqual({ error: "Failed to fetch campaign guide" });
    errSpy.mockRestore();
  });
});
