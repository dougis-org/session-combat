/**
 * @jest-environment node
 */
import { NextResponse } from "next/server";
import { PUT, DELETE, GUIDE_BODY_MAX_BYTES } from "@/app/api/campaigns/[id]/guide/[chapterId]/route";
import { assertCampaignAccess } from "@/lib/utils/campaign";
import { saveGuideChapter, clearGuideChapter } from "@/lib/storage/campaignGuideRepo";
import {
  MOCK_AUTH,
  makeRouteRequest,
  mockAuthState,
} from "@/tests/unit/helpers/route.test.helpers";

jest.mock("@/lib/middleware", () =>
  require("@/tests/unit/helpers/route.test.helpers").createMockMiddleware(),
);
jest.mock("@/lib/utils/campaign", () => ({ assertCampaignAccess: jest.fn() }));
jest.mock("@/lib/storage/campaignGuideRepo", () => ({
  saveGuideChapter: jest.fn(),
  clearGuideChapter: jest.fn(),
}));

const mockedAccess = jest.mocked(assertCampaignAccess);
const mockedSave = jest.mocked(saveGuideChapter);
const mockedClear = jest.mocked(clearGuideChapter);

const URL_ = "http://localhost/api/campaigns/camp-1/guide/ch-1";
const params = (chapterId = "ch-1") => ({ params: Promise.resolve({ id: "camp-1", chapterId }) });
const CAMPAIGN = {
  id: "camp-1",
  userId: MOCK_AUTH.userId,
  name: "C",
  moduleName: "M",
  chapters: [
    { id: "ch-1", title: "One", order: 0 },
    { id: "ch-2", title: "Two", order: 1 },
  ],
  partyIds: [],
  status: "active" as const,
  notes: "",
  createdAt: new Date(),
  updatedAt: new Date(),
};
const SECTIONS = [{ id: "s1", kind: "read-aloud", title: "T", text: "Hello" }];
const asDm = () => mockedAccess.mockResolvedValue({ campaign: CAMPAIGN, role: "dm" });
const put = (body: unknown, chapterId = "ch-1") =>
  PUT(makeRouteRequest(URL_, "PUT", body), params(chapterId));
const del = (chapterId = "ch-1") => DELETE(makeRouteRequest(URL_, "DELETE"), params(chapterId));

describe("PUT/DELETE /api/campaigns/[id]/guide/[chapterId]", () => {
  beforeEach(() => {
    jest.resetAllMocks();
    mockAuthState.payload = MOCK_AUTH;
    asDm();
  });

  it("T11: 401 when unauthenticated", async () => {
    mockAuthState.payload = null;
    expect((await put({ sections: SECTIONS })).status).toBe(401);
    expect((await del()).status).toBe(401);
  });

  it("T10: non-DM roles and missing access get 404 without reading the body", async () => {
    const text = jest.spyOn(Request.prototype, "json");
    for (const role of ["player"] as const) {
      mockedAccess.mockResolvedValue({ campaign: CAMPAIGN, role });
      for (const res of [await put({ sections: SECTIONS }), await del()]) {
        expect(res.status).toBe(404);
        expect(await res.json()).toEqual({ error: "Campaign not found" });
      }
    }
    mockedAccess.mockResolvedValue(NextResponse.json({ error: "Campaign not found" }, { status: 404 }));
    const bad = await PUT(makeRouteRequest(URL_, "PUT", undefined), params());
    expect(bad.status).toBe(404);
    expect(await del().then((r) => r.status)).toBe(404);
    expect(mockedSave).not.toHaveBeenCalled();
    expect(mockedClear).not.toHaveBeenCalled();
    text.mockRestore();
  });

  it("T10: non-DM with malformed body still gets 404, not 400", async () => {
    mockedAccess.mockResolvedValue({ campaign: CAMPAIGN, role: "player" });
    const req = makeRouteRequest(URL_, "PUT");
    const res = await PUT(req, params());
    expect(res.status).toBe(404);
  });

  it("rejects invalid route identifiers with 400 before access checks", async () => {
    for (const bad of ["", "x".repeat(201), "a\u0000b"]) {
      const p = await PUT(makeRouteRequest(URL_, "PUT", { sections: SECTIONS }), params(bad));
      expect(p.status).toBe(400);
      const d = await DELETE(makeRouteRequest(URL_, "DELETE"), params(bad));
      expect(d.status).toBe(400);
    }
    const noId = await PUT(makeRouteRequest(URL_, "PUT", { sections: SECTIONS }), {
      params: Promise.resolve({ id: "", chapterId: "ch-1" }),
    });
    expect(noId.status).toBe(400);
    expect(mockedAccess).not.toHaveBeenCalled();
  });

  it("T12: unknown chapter 404s on PUT", async () => {
    const res = await put({ sections: SECTIONS }, "nope");
    expect(res.status).toBe(404);
    expect(await res.json()).toEqual({ error: "Chapter not found" });
    expect(mockedSave).not.toHaveBeenCalled();
  });

  it("T12/T13: chapter check precedes validation", async () => {
    const res = await put({ sections: "bad" }, "nope");
    expect(await res.json()).toEqual({ error: "Chapter not found" });
  });

  it.each([
    ["non-array", { sections: "x" }, "sections: sections must be an array"],
    ["missing body object", [], "sections: sections must be an array"],
    ["null body", null, "sections: sections must be an array"],
    ["too many", { sections: Array.from({ length: 61 }, (_, i) => ({ id: `s${i}`, kind: "dm-notes", text: "x" })) }, "sections: at most 60 sections are allowed"],
    ["long title", { sections: [{ id: "a", kind: "dm-notes", title: "t".repeat(201), text: "x" }] }, "sections 0.title: title exceeds maximum length of 200 characters"],
    ["long text", { sections: [{ id: "a", kind: "dm-notes", text: "x".repeat(5001) }] }, "sections 0.text: text exceeds maximum length of 5000 characters"],
    ["blank text", { sections: [{ id: "a", kind: "dm-notes", text: "   " }] }, "sections 0.text: text must be a non-empty string"],
    ["bad kind", { sections: [{ id: "a", kind: "zzz", text: "x" }] }, expect.stringContaining("invalid section kind")],
    ["dup ids", { sections: [{ id: "a", kind: "dm-notes", text: "x" }, { id: "a", kind: "dm-notes", text: "y" }] }, "sections: section ids must be unique within a chapter"],
  ])("T13: 400 for %s", async (_n, body, message) => {
    const res = await put(body);
    expect(res.status).toBe(400);
    expect(await res.json()).toEqual({ error: message });
    expect(mockedSave).not.toHaveBeenCalled();
  });

  it("T14: 413 for oversize and 400 for malformed JSON", async () => {
    const big = await PUT(
      makeRouteRequest(URL_, "PUT", { sections: SECTIONS }, { "content-length": String(GUIDE_BODY_MAX_BYTES + 1) }),
      params(),
    );
    expect(big.status).toBe(413);
    expect(await big.json()).toEqual({ error: "Request body is too large" });

    const res = await PUT(makeRouteRequest(URL_, "PUT"), params());
    expect(res.status).toBe(400);
    expect(await res.json()).toEqual({ error: "Invalid JSON" });
    expect(GUIDE_BODY_MAX_BYTES).toBe(2 * 1024 * 1024);
  });

  it("PUT saves sections and returns them", async () => {
    mockedSave.mockResolvedValue();
    const res = await put({ sections: SECTIONS });
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ chapterId: "ch-1", sections: SECTIONS });
    expect(mockedSave).toHaveBeenCalledWith("camp-1", "ch-1", SECTIONS);
  });

  it("T15: 500 on storage failure", async () => {
    const err = jest.spyOn(console, "error").mockImplementation();
    mockedSave.mockRejectedValue(new Error("boom"));
    mockedClear.mockRejectedValue(new Error("boom"));
    const p = await put({ sections: SECTIONS });
    expect(p.status).toBe(500);
    expect(await p.json()).toEqual({ error: "Failed to save campaign guide" });
    const d = await del();
    expect(d.status).toBe(500);
    expect(await d.json()).toEqual({ error: "Failed to delete campaign guide section" });
    err.mockRestore();
  });

  it("T16: DELETE is idempotent", async () => {
    mockedClear.mockResolvedValue();
    for (let i = 0; i < 2; i++) {
      const res = await del();
      expect(res.status).toBe(200);
      expect(await res.json()).toEqual({ chapterId: "ch-1", sections: [] });
    }
    expect(mockedClear).toHaveBeenCalledWith("camp-1", "ch-1");
  });

  it("T17: DELETE of a non-campaign chapter succeeds", async () => {
    mockedClear.mockResolvedValue();
    const res = await del("orphan");
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ chapterId: "orphan", sections: [] });
    expect(mockedClear).toHaveBeenCalledWith("camp-1", "orphan");
  });

  it("T18: PUT with empty sections behaves as DELETE", async () => {
    mockedSave.mockResolvedValue();
    const res = await put({ sections: [] });
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ chapterId: "ch-1", sections: [] });
    expect(mockedSave).toHaveBeenCalledWith("camp-1", "ch-1", []);
  });

  it("T19: 60 max-size sections is accepted", async () => {
    mockedSave.mockResolvedValue();
    const sections = Array.from({ length: 60 }, (_, i) => ({
      id: `s${i}`,
      kind: "dm-notes",
      title: "t".repeat(200),
      text: "x".repeat(5000),
    }));
    const res = await put({ sections });
    expect(res.status).toBe(200);
  });
});
