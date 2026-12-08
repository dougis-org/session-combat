/**
 * @jest-environment node
 */
import { DELETE } from "@/app/api/campaigns/global/[id]/route";
import { requireAdmin } from "@/lib/api-helpers";
import * as campaignTemplateRepo from "@/lib/storage/campaignTemplateRepo";
import {
  makeRouteRequest,
  mockAdminDenied,
} from "@/tests/unit/helpers/route.test.helpers";

jest.mock("@/lib/api-helpers", () => ({ requireAdmin: jest.fn() }));
jest.mock("@/lib/storage/campaignTemplateRepo", () => ({
  deleteCampaignTemplate: jest.fn(),
}));

const mockedRequireAdmin = jest.mocked(requireAdmin);
const mockedTemplateRepo = jest.mocked(campaignTemplateRepo);

const TEMPLATE_ID = "tpl-1";
const BASE_URL = `http://localhost/api/campaigns/global/${TEMPLATE_ID}`;
const PARAMS = Promise.resolve({ id: TEMPLATE_ID });

beforeEach(() => {
  jest.clearAllMocks();
  mockedRequireAdmin.mockResolvedValue(null);
});

const INVALID_IDS: Array<[string, string]> = [
  ["empty", ""],
  ["201 chars", "a".repeat(201)],
  ["whitespace-only", "   "],
];

describe("DELETE /api/campaigns/global/[id]", () => {
  it.each(INVALID_IDS)("returns 400 for %s id without touching storage", async (_label, id) => {
    const res = await DELETE(makeRouteRequest(BASE_URL, "DELETE"), { params: Promise.resolve({ id }) });
    expect(res.status).toBe(400);
    expect(mockedTemplateRepo.deleteCampaignTemplate).not.toHaveBeenCalled();
  });

  it("returns 403 (not 400) for non-admin with invalid id", async () => {
    mockAdminDenied(mockedRequireAdmin as jest.Mock, 403);
    const res = await DELETE(makeRouteRequest(BASE_URL, "DELETE"), { params: Promise.resolve({ id: "" }) });
    expect(res.status).toBe(403);
  });

  it("returns 401 (not 400) for unauthenticated with invalid id", async () => {
    mockAdminDenied(mockedRequireAdmin as jest.Mock, 401);
    const res = await DELETE(makeRouteRequest(BASE_URL, "DELETE"), { params: Promise.resolve({ id: "" }) });
    expect(res.status).toBe(401);
  });

  it("returns 200 when template is deleted", async () => {
    mockedTemplateRepo.deleteCampaignTemplate.mockResolvedValue(true as any);
    const res = await DELETE(makeRouteRequest(BASE_URL, "DELETE"), { params: PARAMS });
    expect(res.status).toBe(200);
    expect((await res.json()).success).toBe(true);
  });

  it("returns 404 when template does not exist", async () => {
    mockedTemplateRepo.deleteCampaignTemplate.mockResolvedValue(false as any);
    const res = await DELETE(makeRouteRequest(BASE_URL, "DELETE"), { params: PARAMS });
    expect(res.status).toBe(404);
    expect((await res.json()).error).toMatch(/not found/i);
  });

  it("returns 401 when not authenticated", async () => {
    mockAdminDenied(mockedRequireAdmin as jest.Mock, 401);
    const res = await DELETE(makeRouteRequest(BASE_URL, "DELETE"), { params: PARAMS });
    expect(res.status).toBe(401);
  });

  it("returns 403 when not admin", async () => {
    mockAdminDenied(mockedRequireAdmin as jest.Mock, 403);
    const res = await DELETE(makeRouteRequest(BASE_URL, "DELETE"), { params: PARAMS });
    expect(res.status).toBe(403);
  });

  it("returns 500 when storage throws", async () => {
    mockedTemplateRepo.deleteCampaignTemplate.mockRejectedValue(new Error("DB error"));
    const res = await DELETE(makeRouteRequest(BASE_URL, "DELETE"), { params: PARAMS });
    expect(res.status).toBe(500);
  });
});
