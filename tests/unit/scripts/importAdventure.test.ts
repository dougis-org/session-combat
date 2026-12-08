/**
 * @jest-environment node
 */
import { promises as fs } from "node:fs";
import os from "node:os";
import path from "node:path";
import { makeBundle } from "../lib/adventures/fixtures";
import { FakeDb } from "../lib/adventures/fakeDb";

const fakeDb = new FakeDb();
const close = jest.fn(async () => {});
const connect = jest.fn(async (_uri: string, _db: string) => ({ db: fakeDb as any, close }));
const GOBLIN = {
  id: "srd-goblin", userId: "GLOBAL", name: "Goblin", size: "small", type: "humanoid",
  ac: 15, hp: 7, maxHp: 7, speed: "30 ft.", challengeRating: 0.25,
  abilityScores: { strength: 8, dexterity: 14, constitution: 10, intelligence: 10, wisdom: 8, charisma: 8 },
};

import { runCli } from "@/lib/scripts/importAdventure";

const ENV = { MONGODB_URI: "mongodb://user:s3cret@db.example.com:27017/x?a=b", MONGODB_DB: "testdb" };

let dir: string;
let file: string;
function io() {
  const out: string[] = [];
  const err: string[] = [];
  return { io: { out: (m: string) => out.push(m), err: (m: string) => err.push(m) }, out, err, all: () => [...out, ...err].join("\n") };
}

beforeEach(async () => {
  dir = await fs.mkdtemp(path.join(os.tmpdir(), "imp-"));
  file = path.join(dir, "adventure.json");
  await fs.writeFile(file, JSON.stringify(makeBundle()));
  fakeDb.cols.clear();
  fakeDb.collection("monsterTemplates").docs.push({ ...GOBLIN });
  fakeDb.collection("monsterTemplates").writes.length = 0;
  connect.mockClear();
  close.mockClear();
});
afterEach(() => fs.rm(dir, { recursive: true, force: true }));

describe("runCli", () => {
  it("CLI-7: --help returns 0 with no env and documents copy semantics", async () => {
    const o = io();
    expect(await runCli(["--help"], {}, o.io, connect)).toBe(0);
    expect(o.all()).toMatch(/copy/i);
    expect(o.all()).toMatch(/--apply/);
    expect(o.all()).toMatch(/GLOBAL template, which any\s+signed-in user can read/);
  });

  it("CLI-8: --validate-only needs no env, never touches the db, notes unresolved refs", async () => {
    const o = io();
    expect(await runCli([file, "--validate-only"], {}, o.io, connect)).toBe(0);
    expect(connect).not.toHaveBeenCalled();
    expect(o.all()).toMatch(/unresolved/i);
  });

  it("CLI-9: usage errors print message + usage and exit 1", async () => {
    for (const argv of [[file, "--apply", "--validate-only"], [file, "--bogus"], []]) {
      const o = io();
      expect(await runCli(argv, ENV, o.io, connect)).toBe(1);
      expect(o.err.join("\n")).toMatch(/Usage:/);
    }
  });

  it("connects with exactly the validated env values and closes the handle", async () => {
    const saved = { u: process.env.MONGODB_URI, d: process.env.MONGODB_DB };
    process.env.MONGODB_URI = "mongodb://other.example.com";
    process.env.MONGODB_DB = "otherdb";
    try {
      expect(await runCli([file], ENV, io().io, connect)).toBe(0);
      expect(connect).toHaveBeenCalledWith(ENV.MONGODB_URI, ENV.MONGODB_DB);
      expect(close).toHaveBeenCalledTimes(1);
      // The process env is left alone: no hidden global configuration.
      expect(process.env.MONGODB_URI).toBe("mongodb://other.example.com");
      expect(process.env.MONGODB_DB).toBe("otherdb");
    } finally {
      process.env.MONGODB_URI = saved.u;
      process.env.MONGODB_DB = saved.d;
      if (saved.u === undefined) delete process.env.MONGODB_URI;
      if (saved.d === undefined) delete process.env.MONGODB_DB;
    }
  });

  it("CLI-10: missing env exits 1 and never connects", async () => {
    const o = io();
    expect(await runCli([file], {}, o.io, connect)).toBe(1);
    expect(o.all()).toMatch(/MONGODB_URI/);
    expect(connect).not.toHaveBeenCalled();
  });

  it("CLI-11: dry run prints Target first, report, Nothing written, zero writes", async () => {
    const o = io();
    expect(await runCli([file], ENV, o.io, connect)).toBe(0);
    expect(o.out[0]).toBe("Target: db.example.com:27017, database testdb");
    expect(o.all()).toMatch(/create/);
    expect(o.all()).toMatch(/Nothing written/);
    expect(fakeDb.totalWrites).toBe(0);
  });

  it("applies with --apply and a second run reports unchanged", async () => {
    const first = io();
    expect(await runCli([file, "--apply"], ENV, first.io, connect)).toBe(0);
    expect(fakeDb.totalWrites).toBeGreaterThan(0);
    const writes = fakeDb.totalWrites;
    const second = io();
    expect(await runCli([file, "--apply"], ENV, second.io, connect)).toBe(0);
    expect(fakeDb.totalWrites).toBe(writes);
    expect(second.all()).toMatch(/unchanged/);
  });

  it("CLI-12: output never contains credentials, the URI, or section text", async () => {
    const o = io();
    await runCli([file, "--apply"], ENV, o.io, connect);
    const bad = io();
    await runCli([file], { ...ENV, MONGODB_DB: "" }, bad.io, connect);
    for (const text of [o.all(), bad.all()]) {
      expect(text).not.toContain("s3cret");
      expect(text).not.toContain("mongodb://");
      expect(text).not.toContain("Synthetic read-aloud text.");
      expect(text).not.toContain("Synthetic DM notes.");
    }
    expect(o.all()).toContain("db.example.com");
  });

  it("CLI-13: invalid bundle exits 1 listing every path: message", async () => {
    const b: any = makeBundle();
    b.slug = "BAD";
    b.chapters[0].sections[0].text = "";
    await fs.writeFile(file, JSON.stringify(b));
    const o = io();
    expect(await runCli([file, "--validate-only"], {}, o.io, connect)).toBe(1);
    expect(o.err.join("\n")).toMatch(/slug:/);
    expect(o.err.join("\n")).toMatch(/chapters\[0\]\.sections\[0\]\.text:/);
  });

  it("accepts a directory containing adventure.json", async () => {
    const o = io();
    expect(await runCli([dir, "--validate-only"], {}, o.io, connect)).toBe(0);
  });

  it("CLI-14: apply failure exits 1 and lists written ids", async () => {
    fakeDb.collection("campaignTemplates").failOnWriteNumber = 1;
    const o = io();
    expect(await runCli([file, "--apply"], ENV, o.io, connect)).toBe(1);
    expect(o.all()).toContain("monsterTemplates:cm-example-adventure-test-ogre");
    fakeDb.collection("campaignTemplates").failOnWriteNumber = undefined;
  });

  it("collision exits 1 with no writes", async () => {
    fakeDb.collection("campaignTemplates").docs.push({ id: "x", userId: "GLOBAL", name: "example adventure" });
    const o = io();
    expect(await runCli([file, "--apply"], ENV, o.io, connect)).toBe(1);
    expect(fakeDb.totalWrites).toBe(0);
  });

  it("unresolved library ref exits 1", async () => {
    fakeDb.collection("monsterTemplates").docs.length = 0;
    const o = io();
    expect(await runCli([file], ENV, o.io, connect)).toBe(1);
    expect(o.err.join("\n")).toMatch(/Goblin/);
  });
});
