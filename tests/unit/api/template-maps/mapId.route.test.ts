/**
 * @jest-environment node
 */
import { Readable } from "stream";
import { GET } from "@/app/api/template-maps/[mapId]/route";
import { getDatabase } from "@/lib/db";
import * as gridfs from "@/lib/gridfs";
import { MOCK_AUTH, mockAuthState } from "@/tests/unit/helpers/route.test.helpers";

jest.mock("@/lib/middleware", () =>
  require("@/tests/unit/helpers/route.test.helpers").createMockMiddleware(),
);

jest.mock("@/lib/db", () => ({
  getDatabase: jest.fn(),
}));

jest.mock("@/lib/gridfs", () => ({
  getTemplateMapsBucket: jest.fn(),
  openTemplateMapStream: jest.fn(),
}));

const mockedGetDatabase = jest.mocked(getDatabase);
const mockedGetBucket = jest.mocked(gridfs.getTemplateMapsBucket);
const mockedOpenStream = jest.mocked(gridfs.openTemplateMapStream);

const VALID_MAP_ID = "507f1f77bcf86cd799439011";
const MOCK_BUCKET = {} as never;

function makeRequest(mapId = VALID_MAP_ID): Request {
  return new Request(`http://localhost/api/template-maps/${mapId}`, { method: "GET" });
}

beforeEach(() => {
  jest.clearAllMocks();
  mockAuthState.payload = MOCK_AUTH;
  mockedGetDatabase.mockResolvedValue({} as never);
  mockedGetBucket.mockReturnValue(MOCK_BUCKET);
});

describe("GET /api/template-maps/[mapId]", () => {
  it("returns 401 when unauthenticated", async () => {
    mockAuthState.payload = null;
    const res = await GET(makeRequest() as never, {
      params: Promise.resolve({ mapId: VALID_MAP_ID }),
    });
    expect(res.status).toBe(401);
  });

  it("returns 400 on INVALID_ID", async () => {
    mockedOpenStream.mockRejectedValue(Object.assign(new Error("Invalid"), { code: "INVALID_ID" }));
    const res = await GET(makeRequest("bad-id") as never, {
      params: Promise.resolve({ mapId: "bad-id" }),
    });
    expect(res.status).toBe(400);
  });

  it("returns 404 on NOT_FOUND", async () => {
    mockedOpenStream.mockRejectedValue(Object.assign(new Error("Missing"), { code: "NOT_FOUND" }));
    const res = await GET(makeRequest() as never, {
      params: Promise.resolve({ mapId: VALID_MAP_ID }),
    });
    expect(res.status).toBe(404);
  });

  it("returns 500 on unexpected error", async () => {
    mockedOpenStream.mockRejectedValue(new Error("DB offline"));
    const res = await GET(makeRequest() as never, {
      params: Promise.resolve({ mapId: VALID_MAP_ID }),
    });
    expect(res.status).toBe(500);
  });

  it("streams 200 with Content-Type and Cache-Control headers", async () => {
    mockedOpenStream.mockResolvedValue({
      stream: Readable.from([Buffer.from("jpg-bytes")]) as never,
      contentType: "image/jpeg",
      filename: "ch01-map.jpg",
    });
    const res = await GET(makeRequest() as never, {
      params: Promise.resolve({ mapId: VALID_MAP_ID }),
    });
    expect(res.status).toBe(200);
    expect(res.headers.get("content-type")).toBe("image/jpeg");
    expect(res.headers.get("cache-control")).toContain("immutable");
  });
});
