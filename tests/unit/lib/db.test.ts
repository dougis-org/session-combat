/**
 * @jest-environment node
 */

let mockConnect: jest.Mock;
let mockCreateCollection: jest.Mock;
let mockCollection: jest.Mock;

beforeEach(() => {
  mockConnect = jest.fn().mockResolvedValue(undefined);
  mockCreateCollection = jest.fn().mockResolvedValue({});
  const mockCreateIndex = jest.fn().mockResolvedValue({});
  mockCollection = jest.fn().mockReturnValue({ createIndex: mockCreateIndex });

  jest.resetModules();

  const mockDb = {
    admin: jest.fn().mockReturnValue({ ping: jest.fn().mockResolvedValue({}) }),
    collection: mockCollection,
    createCollection: mockCreateCollection,
    listCollections: jest
      .fn()
      .mockReturnValue({ toArray: jest.fn().mockResolvedValue([]) }),
  };

  jest.doMock("mongodb", () => ({
    MongoClient: jest.fn().mockImplementation(() => ({
      connect: mockConnect,
      db: jest.fn().mockReturnValue(mockDb),
      close: jest.fn().mockResolvedValue(undefined),
    })),
  }));
});

describe("connectToDatabase", () => {
  test("T1-A: concurrent callers share one initialisation", async () => {
    const { connectToDatabase } = require("@/lib/db");

    const [r1, r2] = await Promise.all([
      connectToDatabase(),
      connectToDatabase(),
    ]);

    expect(mockConnect).toHaveBeenCalledTimes(1);
    expect(mockCreateCollection).toHaveBeenCalledTimes(1);
    expect(r1.db).toBe(r2.db);
  });

  test("T1-B: subsequent callers use the cache", async () => {
    const { connectToDatabase } = require("@/lib/db");

    const r1 = await connectToDatabase();
    const r2 = await connectToDatabase();

    expect(mockConnect).toHaveBeenCalledTimes(1);
    expect(mockCreateCollection).toHaveBeenCalledTimes(1);
    expect(r1.db).toBe(r2.db);
  });

  test("T1-C: failed connection allows retry", async () => {
    mockConnect
      .mockRejectedValueOnce(new Error("connection refused"))
      .mockResolvedValue(undefined);

    const { connectToDatabase } = require("@/lib/db");

    await expect(connectToDatabase()).rejects.toThrow("connection refused");
    const result = await connectToDatabase();
    expect(result).toBeDefined();
    expect(mockConnect).toHaveBeenCalledTimes(2);
  });

  test("logs warning when campaignGuides index creation fails with non-existing-index error", async () => {
    const warnSpy = jest.spyOn(console, "warn").mockImplementation();
    const ok = { createIndex: jest.fn().mockResolvedValue({}) };
    const fail = { createIndex: jest.fn().mockRejectedValue(new Error("permission denied")) };
    const byName = new Map([["campaignGuides", fail]]);
    mockCollection.mockImplementation((name: string) => byName.get(name) ?? ok);

    const { connectToDatabase } = require("@/lib/db");
    await connectToDatabase();

    expect(warnSpy).toHaveBeenCalledWith(
      "Warning creating campaignGuides.campaignId index:",
      "permission denied",
    );
    warnSpy.mockRestore();
  });
});
