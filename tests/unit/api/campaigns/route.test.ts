/**
 * @jest-environment node
 */
import { NextRequest, NextResponse } from "next/server";
import { GET, POST } from "@/app/api/campaigns/route";
import { GET as GET_ONE, PATCH, DELETE } from "@/app/api/campaigns/[id]/route";
import { addMember } from "@/lib/storage/membershipRepo";
import * as partyRepo from "@/lib/storage/partyRepo";
import { assertCampaignAccess } from "@/lib/utils/campaign";
import {
  MOCK_AUTH,
  makeRouteRequest,
  itReturns401,
  itReturns500,
  itReturns401WithParams,
  itReturns500WithParams,
  mockAuthState,
} from "@/tests/unit/helpers/route.test.helpers";

jest.mock("@/lib/middleware", () => require("@/tests/unit/helpers/route.test.helpers").createMockMiddleware());

jest.mock("@/lib/storage/membershipRepo", () => ({
  addMember: jest.fn().mockResolvedValue(undefined),
}));

jest.mock("@/lib/storage/partyRepo", () => ({
  saveParty: jest.fn().mockResolvedValue(undefined),
  deleteParty: jest.fn().mockResolvedValue(undefined),
}));

jest.mock("@/lib/storage/campaignRepo", () => ({
  loadCampaigns: jest.fn(),
  saveCampaign: jest.fn(),
  deleteCampaign: jest.fn(),
}));

import * as campaignRepo from "@/lib/storage/campaignRepo";

jest.mock("@/lib/utils/campaign", () => ({
  ...jest.requireActual("@/lib/utils/campaign"),
  assertCampaignAccess: jest.fn(),
}));

const mockedAssertCampaignAccess = jest.mocked(assertCampaignAccess);
const mockedStorage = { addMember: jest.mocked(addMember) };
const mockedPartyRepo = jest.mocked(partyRepo);
const mockedCampaignRepo = jest.mocked(campaignRepo);

const MOCK_CAMPAIGN = {
  id: "campaign-1",
  userId: "user-123",
  name: "Lost Mine of Phandelver",
  moduleName: "LMoP",
  chapters: [],
  status: "active",
  notes: "",
  createdAt: new Date("2026-01-01"),
  updatedAt: new Date("2026-01-01"),
};

const BASE_URL = "http://localhost/api/campaigns";
const makeGetRequest = () => makeRouteRequest(BASE_URL, "GET");
const makePostRequest = (body: unknown) => makeRouteRequest(BASE_URL, "POST", body);
const makeIdRequest = (method: string, body?: unknown) =>
  makeRouteRequest(`${BASE_URL}/campaign-1`, method, body);
const PARAMS = Promise.resolve({ id: "campaign-1" });
const PATCH_SINGLE_CHAPTER = [{ id: "ch-5", title: "New Chapter 5", order: 0 }];

// ─── GET /api/campaigns ───────────────────────────────────────────────────────

describe("GET /api/campaigns", () => {
  beforeEach(() => jest.clearAllMocks());

  itReturns401(GET, makeGetRequest);

  it("returns list of campaigns", async () => {
    mockedCampaignRepo.loadCampaigns.mockResolvedValue([MOCK_CAMPAIGN] as any);

    const response = await GET(makeGetRequest());
    expect(response.status).toBe(200);
    const body = await response.json();
    expect(body).toHaveLength(1);
    expect(body[0].name).toBe("Lost Mine of Phandelver");
  });

  it("T1b: strips DM notes from campaigns where the caller is not the DM, keeps them for DM campaigns", async () => {
    mockedCampaignRepo.loadCampaigns.mockResolvedValue([
      { ...MOCK_CAMPAIGN, id: "c-dm", notes: "dm secret", memberRole: "dm", memberStatus: "active" },
      { ...MOCK_CAMPAIGN, id: "c-pl", notes: "other dm secret", memberRole: "player", memberStatus: "active" },
      { ...MOCK_CAMPAIGN, id: "c-inv", notes: "invite secret", memberRole: "player", memberStatus: "invited" },
    ] as any);

    const response = await GET(makeGetRequest());
    const body = await response.json();
    expect(body.find((c: any) => c.id === "c-dm").notes).toBe("dm secret");
    expect(body.find((c: any) => c.id === "c-pl")).not.toHaveProperty("notes");
    expect(body.find((c: any) => c.id === "c-inv")).not.toHaveProperty("notes");
    expect(JSON.stringify(body)).not.toContain("other dm secret");
    expect(JSON.stringify(body)).not.toContain("invite secret");
  });

  it("returns empty array when no campaigns", async () => {
    mockedCampaignRepo.loadCampaigns.mockResolvedValue([]);

    const response = await GET(makeGetRequest());
    expect(response.status).toBe(200);
    expect(await response.json()).toEqual([]);
  });

  it("passes through the repo's memberRole/memberStatus annotations as a flat array", async () => {
    mockedCampaignRepo.loadCampaigns.mockResolvedValue([
      { ...MOCK_CAMPAIGN, memberRole: "player", memberStatus: "invited" },
    ] as any);

    const response = await GET(makeGetRequest());
    expect(response.status).toBe(200);
    const body = await response.json();
    expect(Array.isArray(body)).toBe(true);
    expect(body[0].memberRole).toBe("player");
    expect(body[0].memberStatus).toBe("invited");
  });

  itReturns500(
    GET,
    makeGetRequest,
    () => mockedCampaignRepo.loadCampaigns.mockRejectedValue(new Error("DB error"))
  );
});

// ─── POST /api/campaigns ──────────────────────────────────────────────────────

describe("POST /api/campaigns", () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockedCampaignRepo.saveCampaign.mockResolvedValue(undefined as any);
    mockedPartyRepo.saveParty.mockResolvedValue(undefined as any);
    mockedPartyRepo.deleteParty.mockResolvedValue(undefined as any);
    mockedStorage.addMember.mockResolvedValue(undefined as any);
  });

  itReturns401(POST, () => makePostRequest({ name: "Test" }));

  it("returns 400 for malformed JSON body", async () => {
    const request = new NextRequest(BASE_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json", cookie: "auth-token=t" },
      body: "not-json",
    });
    const response = await POST(request);
    expect(response.status).toBe(400);
  });

  it("returns 400 when JSON body is not an object (array)", async () => {
    const response = await POST(makePostRequest(["not", "an", "object"]));
    expect(response.status).toBe(400);
  });

  it("returns 400 when JSON body is not an object (null)", async () => {
    const response = await POST(makePostRequest(null));
    expect(response.status).toBe(400);
  });

  it("returns 400 when JSON body is not an object (string)", async () => {
    const response = await POST(makePostRequest("just a string"));
    expect(response.status).toBe(400);
  });

  it("returns 400 when name is missing", async () => {
    const response = await POST(makePostRequest({ moduleName: "X" }));
    expect(response.status).toBe(400);
  });

  it("returns 400 when name is blank", async () => {
    const response = await POST(makePostRequest({ name: "   " }));
    expect(response.status).toBe(400);
  });

  it("returns 400 when name is a non-string type", async () => {
    const response = await POST(makePostRequest({ name: 123 }));
    expect(response.status).toBe(400);
  });

  it("creates campaign with required fields and returns 201", async () => {
    const response = await POST(makePostRequest({ name: "  Dragon Heist  " }));
    expect(response.status).toBe(201);
    const body = await response.json();
    expect(body.name).toBe("Dragon Heist");
    expect(body.userId).toBe("user-123");
    expect(body.moduleName).toBe("");
    expect(body.chapters).toEqual([]);
    expect(body.status).toBe("active");
    expect(body.notes).toBe("");
    expect(body).not.toHaveProperty("active");
    expect(body.id).toMatch(/^[0-9a-f-]{36}$/i);
  });

  it("creates campaign with optional moduleName and explicit status", async () => {
    const response = await POST(
      makePostRequest({
        name: "Dragon Heist",
        moduleName: " DH ",
        status: "planning",
      })
    );
    expect(response.status).toBe(201);
    const body = await response.json();
    expect(body.moduleName).toBe("DH");
    expect(body.status).toBe("planning");
    expect(body).not.toHaveProperty("active");
  });

  it("POST with no status defaults to active", async () => {
    const response = await POST(makePostRequest({ name: "Test" }));
    expect(response.status).toBe(201);
    expect((await response.json()).status).toBe("active");
  });

  it("POST with no notes defaults to empty string", async () => {
    const response = await POST(makePostRequest({ name: "Test" }));
    expect((await response.json()).notes).toBe("");
  });

  it("POST returns 400 when notes exceed 10000 chars", async () => {
    const response = await POST(makePostRequest({ name: "Test", notes: "x".repeat(10001) }));
    expect(response.status).toBe(400);
  });

  it("POST returns 201 when notes are exactly 10000 chars", async () => {
    const response = await POST(makePostRequest({ name: "Test", notes: "x".repeat(10000) }));
    expect(response.status).toBe(201);
  });

  it("ignores non-string moduleName", async () => {
    const response = await POST(
      makePostRequest({ name: "Test", moduleName: 42 })
    );
    expect(response.status).toBe(201);
    expect((await response.json()).moduleName).toBe("");
  });

  it("creates campaign with chapters and valid currentChapterId", async () => {
    const response = await POST(
      makePostRequest({
        name: "Lost Mine",
        chapters: [
          { id: "ch-1", title: "Chapter 1", order: 1 },
          { id: "ch-2", title: "Chapter 2", order: 0 },
        ],
        currentChapterId: "ch-2",
      })
    );
    expect(response.status).toBe(201);
    const body = await response.json();
    expect(body.chapters).toEqual([
      { id: "ch-2", title: "Chapter 2", order: 0 },
      { id: "ch-1", title: "Chapter 1", order: 1 },
    ]);
    expect(body.currentChapterId).toBe("ch-2");
  });

  it("clears currentChapterId if it does not exist in chapters", async () => {
    const response = await POST(
      makePostRequest({
        name: "Lost Mine",
        chapters: [
          { id: "ch-1", title: "Chapter 1", order: 0 },
        ],
        currentChapterId: "nonexistent-id",
      })
    );
    expect(response.status).toBe(201);
    const body = await response.json();
    expect(body.currentChapterId).toBeUndefined();
  });

  it("creates a default 'Main Party' linked to the new campaign", async () => {
    const response = await POST(makePostRequest({ name: "Dragon Heist" }));
    expect(response.status).toBe(201);
    const body = await response.json();
    expect(mockedPartyRepo.saveParty).toHaveBeenCalledWith(
      expect.objectContaining({
        name: "Main Party",
        userId: "user-123",
        members: [],
      })
    );
  });

  it("saves the party after the campaign and before the member", async () => {
    const calls: string[] = [];
    mockedCampaignRepo.saveCampaign.mockImplementation(async () => {
      calls.push("saveCampaign");
    });
    mockedPartyRepo.saveParty.mockImplementation(async () => {
      calls.push("saveParty");
    });
    mockedStorage.addMember.mockImplementation(async () => {
      calls.push("addMember");
    });

    await POST(makePostRequest({ name: "Dragon Heist" }));

    expect(calls).toEqual(["saveCampaign", "saveParty", "addMember"]);
  });

  it("does not include a party key in the response body", async () => {
    const response = await POST(makePostRequest({ name: "Dragon Heist" }));
    const body = await response.json();
    expect(body).not.toHaveProperty("party");
  });

  it("rolls back the campaign when saveParty fails", async () => {
    mockedPartyRepo.saveParty.mockRejectedValue(new Error("party save failed"));

    const response = await POST(makePostRequest({ name: "Doomed" }));

    expect(response.status).toBe(500);
    expect(mockedCampaignRepo.deleteCampaign).toHaveBeenCalledWith(
      expect.any(String),
      "user-123"
    );
    expect(mockedStorage.addMember).not.toHaveBeenCalled();
  });

  it("still returns 500 for the original error when deleteCampaign rollback itself fails after saveParty fails", async () => {
    mockedPartyRepo.saveParty.mockRejectedValue(new Error("party save failed"));
    mockedCampaignRepo.deleteCampaign.mockRejectedValue(new Error("delete campaign failed"));

    const response = await POST(makePostRequest({ name: "Doomed" }));

    expect(response.status).toBe(500);
    expect(mockedCampaignRepo.deleteCampaign).toHaveBeenCalled();
    expect(mockedStorage.addMember).not.toHaveBeenCalled();
  });

  it("rolls back the party then the campaign when addMember fails", async () => {
    mockedStorage.addMember.mockRejectedValue(new Error("member save failed"));

    const response = await POST(makePostRequest({ name: "Doomed" }));

    expect(response.status).toBe(500);
    expect(mockedPartyRepo.deleteParty).toHaveBeenCalledWith(
      expect.any(String),
      "user-123"
    );
    expect(mockedCampaignRepo.deleteCampaign).toHaveBeenCalledWith(
      expect.any(String),
      "user-123"
    );
  });

  it("still rolls back the campaign and rethrows when deleteParty itself fails during member-failure rollback", async () => {
    mockedStorage.addMember.mockRejectedValue(new Error("member save failed"));
    mockedPartyRepo.deleteParty.mockRejectedValue(new Error("delete party failed"));

    const response = await POST(makePostRequest({ name: "Doomed" }));

    expect(response.status).toBe(500);
    expect(mockedPartyRepo.deleteParty).toHaveBeenCalled();
    expect(mockedCampaignRepo.deleteCampaign).toHaveBeenCalledWith(
      expect.any(String),
      "user-123"
    );
  });

  itReturns500(
    POST,
    () => makePostRequest({ name: "Doomed" }),
    () => mockedCampaignRepo.saveCampaign.mockRejectedValue(new Error("DB error"))
  );
});

// ─── GET /api/campaigns/[id] ─────────────────────────────────────────────────

describe("GET /api/campaigns/[id]", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  itReturns401WithParams(GET_ONE, () => makeIdRequest("GET"), PARAMS);

  it("returns 200 with campaign for active DM member", async () => {
    mockedAssertCampaignAccess.mockResolvedValue({ campaign: MOCK_CAMPAIGN as any, role: "dm" });

    const response = await GET_ONE(makeIdRequest("GET"), { params: PARAMS });
    expect(response.status).toBe(200);
    expect((await response.json()).name).toBe("Lost Mine of Phandelver");
  });

  it("returns 200 with campaign for active player member", async () => {
    mockedAssertCampaignAccess.mockResolvedValue({ campaign: MOCK_CAMPAIGN as any, role: "player" });

    const response = await GET_ONE(makeIdRequest("GET"), { params: PARAMS });
    expect(response.status).toBe(200);
    expect((await response.json()).name).toBe("Lost Mine of Phandelver");
  });

  it("T1: omits private DM notes for an active player member", async () => {
    mockedAssertCampaignAccess.mockResolvedValue({
      campaign: { ...MOCK_CAMPAIGN, notes: "secret plot twist" } as any,
      role: "player",
    });

    const response = await GET_ONE(makeIdRequest("GET"), { params: PARAMS });
    expect(response.status).toBe(200);
    const body = await response.json();
    expect(body).not.toHaveProperty("notes");
    expect(JSON.stringify(body)).not.toContain("secret plot twist");
    expect(body.name).toBe("Lost Mine of Phandelver");
  });

  it("T2: includes DM notes for the DM", async () => {
    mockedAssertCampaignAccess.mockResolvedValue({
      campaign: { ...MOCK_CAMPAIGN, notes: "secret plot twist" } as any,
      role: "dm",
    });

    const response = await GET_ONE(makeIdRequest("GET"), { params: PARAMS });
    expect((await response.json()).notes).toBe("secret plot twist");
  });

  it("returns 404 when assertCampaignAccess denies (non-member)", async () => {
    mockedAssertCampaignAccess.mockResolvedValue(
      NextResponse.json({ error: "Campaign not found" }, { status: 404 })
    );

    const response = await GET_ONE(makeIdRequest("GET"), { params: PARAMS });
    expect(response.status).toBe(404);
    expect((await response.json()).error).toBe("Campaign not found");
  });

  itReturns500WithParams(
    GET_ONE,
    () => makeIdRequest("GET"),
    PARAMS,
    () => mockedAssertCampaignAccess.mockRejectedValue(new Error("DB error"))
  );
});

// ─── PATCH /api/campaigns/[id] ───────────────────────────────────────────────

describe("PATCH /api/campaigns/[id]", () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockedAssertCampaignAccess.mockResolvedValue({ campaign: { ...MOCK_CAMPAIGN } as any, role: "dm" });
    mockedCampaignRepo.saveCampaign.mockResolvedValue(undefined as any);
  });

  itReturns401WithParams(PATCH, () => makeIdRequest("PATCH", {}), PARAMS);

  it("updates name and returns 200", async () => {
    const response = await PATCH(
      makeIdRequest("PATCH", { name: " New Name " }),
      { params: PARAMS }
    );
    expect(response.status).toBe(200);
    expect((await response.json()).name).toBe("New Name");
  });

  it("updates moduleName and status fields", async () => {
    const response = await PATCH(
      makeIdRequest("PATCH", {
        moduleName: " DH2 ",
        status: "completed",
      }),
      { params: PARAMS }
    );
    expect(response.status).toBe(200);
    const body = await response.json();
    expect(body.moduleName).toBe("DH2");
    expect(body.status).toBe("completed");
    expect(body).not.toHaveProperty("active");
  });

  it("returns 400 when status is invalid", async () => {
    const response = await PATCH(
      makeIdRequest("PATCH", { status: "running" }),
      { params: PARAMS }
    );
    expect(response.status).toBe(400);
  });

  it("returns 400 when status is empty string", async () => {
    const response = await PATCH(
      makeIdRequest("PATCH", { status: "" }),
      { params: PARAMS }
    );
    expect(response.status).toBe(400);
  });

  it("returns 200 when status is on-hold", async () => {
    const response = await PATCH(
      makeIdRequest("PATCH", { status: "on-hold" }),
      { params: PARAMS }
    );
    expect(response.status).toBe(200);
    expect((await response.json()).status).toBe("on-hold");
  });

  it("returns 400 when notes exceed 10000 chars", async () => {
    const response = await PATCH(
      makeIdRequest("PATCH", { notes: "x".repeat(10001) }),
      { params: PARAMS }
    );
    expect(response.status).toBe(400);
  });

  it("returns 200 when notes are exactly 10000 chars", async () => {
    const response = await PATCH(
      makeIdRequest("PATCH", { notes: "x".repeat(10000) }),
      { params: PARAMS }
    );
    expect(response.status).toBe(200);
    expect((await response.json()).notes).toHaveLength(10000);
  });

  it("PATCH response does not include active field", async () => {
    const response = await PATCH(
      makeIdRequest("PATCH", { name: "Updated" }),
      { params: PARAMS }
    );
    expect(response.status).toBe(200);
    expect(await response.json()).not.toHaveProperty("active");
  });

  it("treats missing status field on stored document as active (backwards compat)", async () => {
    mockedAssertCampaignAccess.mockResolvedValue({ campaign: { ...MOCK_CAMPAIGN, status: undefined } as any, role: "dm" });
    const response = await PATCH(
      makeIdRequest("PATCH", { name: "Test" }),
      { params: PARAMS }
    );
    expect(response.status).toBe(200);
    expect((await response.json()).status).toBe("active");
  });

  it("strips legacy active field from stored document in PATCH response", async () => {
    mockedAssertCampaignAccess.mockResolvedValue({ campaign: { ...MOCK_CAMPAIGN, active: true } as any, role: "dm" });
    const response = await PATCH(
      makeIdRequest("PATCH", { name: "Test" }),
      { params: PARAMS }
    );
    expect(response.status).toBe(200);
    expect(await response.json()).not.toHaveProperty("active");
  });

  it("returns 404 when active player attempts PATCH", async () => {
    mockedAssertCampaignAccess.mockResolvedValue({ campaign: MOCK_CAMPAIGN as any, role: "player" });
    const response = await PATCH(makeIdRequest("PATCH", { name: "X" }), { params: PARAMS });
    expect(response.status).toBe(404);
    expect((await response.json()).error).toBe("Campaign not found");
  });

  it("returns 400 when name is blank", async () => {
    const response = await PATCH(
      makeIdRequest("PATCH", { name: "   " }),
      { params: PARAMS }
    );
    expect(response.status).toBe(400);
  });

  it("ignores non-string moduleName", async () => {
    const response = await PATCH(
      makeIdRequest("PATCH", { moduleName: 99 }),
      { params: PARAMS }
    );
    expect(response.status).toBe(200);
    const body = await response.json();
    expect(body.moduleName).toBe(MOCK_CAMPAIGN.moduleName);
  });


  it("returns 400 when chapters is not an array on PATCH", async () => {
    const response = await PATCH(
      makeIdRequest("PATCH", { chapters: "not-an-array" }),
      { params: PARAMS }
    );
    expect(response.status).toBe(400);
  });

  it("updates chapters and currentChapterId on PATCH", async () => {
    const response = await PATCH(
      makeIdRequest("PATCH", {
        chapters: PATCH_SINGLE_CHAPTER,
        currentChapterId: "ch-5",
      }),
      { params: PARAMS }
    );
    expect(response.status).toBe(200);
    const body = await response.json();
    expect(body.chapters).toEqual([
      { id: "ch-5", title: "New Chapter 5", order: 0 },
    ]);
    expect(body.currentChapterId).toBe("ch-5");
  });

  it("clears currentChapterId on PATCH if it is invalid", async () => {
    const response = await PATCH(
      makeIdRequest("PATCH", {
        chapters: PATCH_SINGLE_CHAPTER,
        currentChapterId: "invalid-id",
      }),
      { params: PARAMS }
    );
    expect(response.status).toBe(200);
    const body = await response.json();
    expect(body.currentChapterId).toBeUndefined();
  });

  it("returns 404 when assertCampaignAccess denies (non-member)", async () => {
    mockedAssertCampaignAccess.mockResolvedValue(
      NextResponse.json({ error: "Campaign not found" }, { status: 404 })
    );
    const response = await PATCH(makeIdRequest("PATCH", { name: "X" }), { params: PARAMS });
    expect(response.status).toBe(404);
  });

  itReturns500WithParams(
    PATCH,
    () => makeIdRequest("PATCH", { name: "X" }),
    PARAMS,
    () => mockedAssertCampaignAccess.mockRejectedValue(new Error("DB error"))
  );
});

// ─── DELETE /api/campaigns/[id] ──────────────────────────────────────────────

describe("DELETE /api/campaigns/[id]", () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockedAssertCampaignAccess.mockResolvedValue({ campaign: { ...MOCK_CAMPAIGN } as any, role: "dm" });
    mockedCampaignRepo.deleteCampaign.mockResolvedValue(undefined as any);
  });

  itReturns401WithParams(DELETE, () => makeIdRequest("DELETE"), PARAMS);

  it("deletes campaign and returns 200 for DM", async () => {
    const response = await DELETE(makeIdRequest("DELETE"), { params: PARAMS });
    expect(response.status).toBe(200);
    expect(mockedCampaignRepo.deleteCampaign).toHaveBeenCalledWith("campaign-1", "user-123");
  });

  it("returns 404 when active player attempts DELETE", async () => {
    mockedAssertCampaignAccess.mockResolvedValue({ campaign: MOCK_CAMPAIGN as any, role: "player" });
    const response = await DELETE(makeIdRequest("DELETE"), { params: PARAMS });
    expect(response.status).toBe(404);
    expect((await response.json()).error).toBe("Campaign not found");
  });

  it("returns 404 when assertCampaignAccess denies (non-member)", async () => {
    mockedAssertCampaignAccess.mockResolvedValue(
      NextResponse.json({ error: "Campaign not found" }, { status: 404 })
    );
    const response = await DELETE(makeIdRequest("DELETE"), { params: PARAMS });
    expect(response.status).toBe(404);
  });

  itReturns500WithParams(
    DELETE,
    () => makeIdRequest("DELETE"),
    PARAMS,
    () => mockedAssertCampaignAccess.mockRejectedValue(new Error("DB error"))
  );
});
