/**
 * @jest-environment node
 */
import { MongoClient } from "mongodb";
import { runReportCli } from "@/lib/scripts/reportUnlinkedParties";

jest.mock("mongodb", () => ({ MongoClient: jest.fn() }));

const env = { MONGODB_URI: "mongodb://user:secret@localhost:27017", MONGODB_DB: "test-db" };

describe("reportUnlinkedParties", () => {
  it("T22: lists unreferenced parties and party-less campaigns, reading only", async () => {
    const data: Record<string, unknown[]> = {
      parties: [
        { id: "linked", userId: "u1", name: "Linked" },
        { id: "legacy", userId: "u1", name: "Legacy", campaignId: "c-legacy" },
        { id: "lost", userId: "u1", name: "Lost" },
        { id: "forged", userId: "u1", name: "x\n  campaign: fake" },
      ],
      campaigns: [
        { id: "c-ok", userId: "u1", name: "Fine", partyIds: ["linked"] },
        { id: "c-legacy", userId: "u1", name: "Unmigrated" },
        { id: "c-empty", userId: "u1", name: "Empty", partyIds: [] },
        { id: "c-dangling", userId: "u1", name: "Dangling", partyIds: ["deleted"] },
      ],
    };
    // Only find() exists, so any write would throw.
    const collection = (name: string) => ({ find: () => ({ toArray: async () => data[name] }) });
    const close = jest.fn();
    jest.mocked(MongoClient).mockImplementation(
      () => ({ connect: jest.fn(), db: () => ({ collection }), close }) as never
    );
    const out: string[] = [];

    const code = await runReportCli(env, { out: (m) => out.push(m), err: (m) => out.push(m) });

    const report = out.join("\n");
    expect(code).toBe(0);
    expect(report).toContain("User u1");
    expect(report).toContain('party: "Lost" (lost)');
    expect(report).toContain('campaign: "Empty" (c-empty)');
    expect(report).toContain('campaign: "Dangling" (c-dangling)');
    expect(report).not.toMatch(/\((linked|legacy|c-ok|c-legacy)\)/);
    expect(report).not.toContain("\n  campaign: fake");
    expect(report).not.toContain("secret");
    expect(close).toHaveBeenCalled();
  });
});
