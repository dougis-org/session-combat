/**
 * @jest-environment node
 */
import { POST } from "@/app/api/campaigns/global/[id]/copy/route";
import * as campaignTemplateRepo from "@/lib/storage/campaignTemplateRepo";
import { addMember } from "@/lib/storage/membershipRepo";
import {
  MOCK_AUTH,
  makeRouteRequest,
  mockAuthState,
} from "@/tests/unit/helpers/route.test.helpers";

jest.mock("@/lib/middleware", () => require("@/tests/unit/helpers/route.test.helpers").createMockMiddleware());
jest.mock("@/lib/storage/campaignTemplateRepo", () => ({
  loadGlobalCampaignTemplateById: jest.fn(),
}));

jest.mock("@/lib/storage/membershipRepo", () => ({
  addMember: jest.fn(),
}));

jest.mock("@/lib/storage/campaignRepo", () => ({
  saveCampaign: jest.fn(),
  deleteCampaign: jest.fn(),
}));

jest.mock("@/lib/storage/campaignGuideRepo", () => ({
  saveCampaignGuide: jest.fn(),
}));

import * as campaignRepo from "@/lib/storage/campaignRepo";
import * as campaignGuideRepo from "@/lib/storage/campaignGuideRepo";

let uuidCounter = 0;
jest.mock("crypto", () => ({
  randomUUID: jest.fn(() => `uuid-${++uuidCounter}`),
}));

const mockedStorage = {
  loadGlobalCampaignTemplateById: jest.mocked(campaignTemplateRepo).loadGlobalCampaignTemplateById,
  addMember: jest.mocked(addMember),
};
const mockedCampaignRepo = jest.mocked(campaignRepo);
const mockedCampaignGuideRepo = jest.mocked(campaignGuideRepo);

const TEMPLATE_ID = "tpl-1";
const BASE_URL = `http://localhost/api/campaigns/global/${TEMPLATE_ID}/copy`;
const PARAMS = Promise.resolve({ id: TEMPLATE_ID });

const MOCK_TEMPLATE = {
  id: TEMPLATE_ID,
  userId: "GLOBAL",
  isGlobal: true,
  name: "Lost Mine of Phandelver",
  moduleName: "LMoP",
  chapters: [
    { id: "orig-ch-1", title: "Chapter 1", order: 0 },
    { id: "orig-ch-2", title: "Chapter 2", order: 1 },
  ],
  createdAt: new Date("2026-01-01"),
  updatedAt: new Date("2026-01-01"),
};

beforeEach(() => {
  jest.clearAllMocks();
  uuidCounter = 0;
  mockAuthState.payload = MOCK_AUTH;
  mockedCampaignRepo.saveCampaign.mockResolvedValue(undefined as any);
  mockedStorage.addMember.mockResolvedValue(undefined as any);
  mockedCampaignRepo.deleteCampaign.mockResolvedValue(undefined as any);
  mockedCampaignGuideRepo.saveCampaignGuide.mockResolvedValue(undefined as any);
});

describe("POST /api/campaigns/global/[id]/copy — auth", () => {
  it("returns 401 when not authenticated", async () => {
    mockAuthState.payload = null;
    const res = await POST(makeRouteRequest(BASE_URL, "POST"), { params: PARAMS });
    expect(res.status).toBe(401);
  });
});

describe("POST /api/campaigns/global/[id]/copy — not found", () => {
  it("returns 404 when template does not exist", async () => {
    mockedStorage.loadGlobalCampaignTemplateById.mockResolvedValue(null as any);
    const res = await POST(makeRouteRequest(BASE_URL, "POST"), { params: PARAMS });
    expect(res.status).toBe(404);
    expect((await res.json()).error).toMatch(/not found/i);
  });
});

describe("POST /api/campaigns/global/[id]/copy — success", () => {
  beforeEach(() => {
    mockedStorage.loadGlobalCampaignTemplateById.mockResolvedValue(MOCK_TEMPLATE as any);
  });

  it("returns 201 with the new campaign", async () => {
    const res = await POST(makeRouteRequest(BASE_URL, "POST"), { params: PARAMS });
    expect(res.status).toBe(201);
  });

  it("assigns the authenticated user's userId", async () => {
    const res = await POST(makeRouteRequest(BASE_URL, "POST"), { params: PARAMS });
    expect((await res.json()).userId).toBe(MOCK_AUTH.userId);
  });

  it("copies name and moduleName from template", async () => {
    const res = await POST(makeRouteRequest(BASE_URL, "POST"), { params: PARAMS });
    const data = await res.json();
    expect(data.name).toBe("Lost Mine of Phandelver");
    expect(data.moduleName).toBe("LMoP");
  });

  it("gives chapters new UUIDs — not the originals", async () => {
    const res = await POST(makeRouteRequest(BASE_URL, "POST"), { params: PARAMS });
    const data = await res.json();
    expect(data.chapters).toHaveLength(2);
    const ids = data.chapters.map((ch: { id: string }) => ch.id);
    expect(ids).not.toContain("orig-ch-1");
    expect(ids).not.toContain("orig-ch-2");
    expect(new Set(ids).size).toBe(2);
  });

  it("sets currentChapterId to the first copied chapter", async () => {
    const res = await POST(makeRouteRequest(BASE_URL, "POST"), { params: PARAMS });
    const data = await res.json();
    expect(data.currentChapterId).toBe(data.chapters[0].id);
  });

  it("sets templateId to the source template id", async () => {
    const res = await POST(makeRouteRequest(BASE_URL, "POST"), { params: PARAMS });
    expect((await res.json()).templateId).toBe(TEMPLATE_ID);
  });

  it("creates campaign with status planning", async () => {
    const res = await POST(makeRouteRequest(BASE_URL, "POST"), { params: PARAMS });
    const data = await res.json();
    expect(data.status).toBe("planning");
    expect(data).not.toHaveProperty("active");
  });

  it("handles empty chapters — currentChapterId is absent", async () => {
    mockedStorage.loadGlobalCampaignTemplateById.mockResolvedValue({
      ...MOCK_TEMPLATE,
      chapters: [],
    } as any);
    const res = await POST(makeRouteRequest(BASE_URL, "POST"), { params: PARAMS });
    expect(res.status).toBe(201);
    const data = await res.json();
    expect(data.chapters).toEqual([]);
    expect(data.currentChapterId).toBeUndefined();
  });
});

describe("POST /api/campaigns/global/[id]/copy — error handling", () => {
  it("returns 500 when loadGlobalCampaignTemplateById throws", async () => {
    mockedStorage.loadGlobalCampaignTemplateById.mockRejectedValue(new Error("DB error"));
    const res = await POST(makeRouteRequest(BASE_URL, "POST"), { params: PARAMS });
    expect(res.status).toBe(500);
  });

  it("returns 500 when saveCampaign throws", async () => {
    mockedStorage.loadGlobalCampaignTemplateById.mockResolvedValue(MOCK_TEMPLATE as any);
    mockedCampaignRepo.saveCampaign.mockRejectedValue(new Error("write failed"));
    const res = await POST(makeRouteRequest(BASE_URL, "POST"), { params: PARAMS });
    expect(res.status).toBe(500);
  });

  it("returns 500 and calls deleteCampaign when addMember throws", async () => {
    mockedStorage.loadGlobalCampaignTemplateById.mockResolvedValue(MOCK_TEMPLATE as any);
    mockedStorage.addMember.mockRejectedValue(new Error("member insert failed"));
    const res = await POST(makeRouteRequest(BASE_URL, "POST"), { params: PARAMS });
    expect(res.status).toBe(500);
    expect(mockedCampaignRepo.deleteCampaign).toHaveBeenCalledTimes(1);
  });

  it("does not call deleteCampaign when saveCampaign fails", async () => {
    mockedStorage.loadGlobalCampaignTemplateById.mockResolvedValue(MOCK_TEMPLATE as any);
    mockedCampaignRepo.saveCampaign.mockRejectedValue(new Error("write failed"));
    const res = await POST(makeRouteRequest(BASE_URL, "POST"), { params: PARAMS });
    expect(res.status).toBe(500);
    expect(mockedCampaignRepo.deleteCampaign).not.toHaveBeenCalled();
  });
});

describe("POST /api/campaigns/global/[id]/copy — chapter guide section split", () => {
  it("T2.4, T2.5, T2.6: strips sections from copied chapters and saves guide keyed by new chapter UUIDs omitting sectionless chapters", async () => {
    const sections = [
      { id: "sec-1", kind: "read-aloud", title: "Entry", text: "The door creaks open." },
      { id: "sec-2", kind: "dm-notes", text: "DC 12 Perception to spot the latch." },
    ];
    mockedStorage.loadGlobalCampaignTemplateById.mockResolvedValue({
      ...MOCK_TEMPLATE,
      chapters: [
        { id: "orig-ch-1", title: "Chapter 1", order: 0, sections },
        { id: "orig-ch-2", title: "Chapter 2", order: 1 },
        { id: "orig-ch-3", title: "Chapter 3", order: 2, sections: [] },
      ],
    } as any);

    const res = await POST(makeRouteRequest(BASE_URL, "POST"), { params: PARAMS });
    expect(res.status).toBe(201);
    const data = await res.json();

    expect("sections" in data.chapters[0]).toBe(false);
    expect("sections" in data.chapters[1]).toBe(false);
    expect("sections" in data.chapters[2]).toBe(false);
    const savedCampaign = mockedCampaignRepo.saveCampaign.mock.calls[0][0];
    expect("sections" in savedCampaign.chapters[0]).toBe(false);
    expect("sections" in savedCampaign.chapters[1]).toBe(false);
    expect("sections" in savedCampaign.chapters[2]).toBe(false);

    expect(mockedCampaignGuideRepo.saveCampaignGuide).toHaveBeenCalledTimes(1);
    const savedGuide = mockedCampaignGuideRepo.saveCampaignGuide.mock.calls[0][0];
    expect(savedGuide.campaignId).toBe(data.id);
    expect(savedGuide.chapters).toEqual([{ chapterId: data.chapters[0].id, sections }]);
    expect(savedGuide.chapters[0].chapterId).not.toBe("orig-ch-1");

    mockedCampaignGuideRepo.saveCampaignGuide.mockClear();
    mockedStorage.loadGlobalCampaignTemplateById.mockResolvedValueOnce({
      ...MOCK_TEMPLATE,
      chapters: [{ id: "orig-ch-1", title: "Chapter 1", order: 0 }],
    } as any);
    expect((await POST(makeRouteRequest(BASE_URL, "POST"), { params: PARAMS })).status).toBe(201);

    mockedStorage.loadGlobalCampaignTemplateById.mockResolvedValueOnce({
      ...MOCK_TEMPLATE,
      chapters: [{ id: "orig-ch-1", title: "Chapter 1", order: 0, sections: [] }],
    } as any);
    expect((await POST(makeRouteRequest(BASE_URL, "POST"), { params: PARAMS })).status).toBe(201);
    expect(mockedCampaignGuideRepo.saveCampaignGuide).not.toHaveBeenCalled();

    mockedStorage.loadGlobalCampaignTemplateById.mockResolvedValueOnce({
      ...MOCK_TEMPLATE,
      chapters: [
        {
          id: "orig-ch-1",
          title: "Chapter 1",
          order: 0,
          sections: [{ id: "sec-1", kind: "read-aloud", text: "Storm gathers." }],
        },
      ],
    } as any);
    mockedCampaignGuideRepo.saveCampaignGuide.mockRejectedValueOnce(new Error("guide write failed"));

    expect((await POST(makeRouteRequest(BASE_URL, "POST"), { params: PARAMS })).status).toBe(500);
    expect(mockedCampaignRepo.deleteCampaign).toHaveBeenCalledTimes(1);
  });

  it.each([
    ["201 chars", "a".repeat(201)],
    ["empty", ""],
    ["whitespace-only", "   "],
  ])("returns 400 for %s template id without loading", async (_l, id) => {
    const res = await POST(makeRouteRequest(BASE_URL, "POST"), { params: Promise.resolve({ id }) });
    expect(res.status).toBe(400);
    expect(mockedStorage.loadGlobalCampaignTemplateById).not.toHaveBeenCalled();
  });

});
