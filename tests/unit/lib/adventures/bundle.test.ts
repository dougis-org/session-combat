/**
 * @jest-environment node
 */
import { promises as fs } from "node:fs";
import os from "node:os";
import path from "node:path";
import {
  BUNDLE_MAX_BYTES,
  parseBundle,
  readBundleFile,
} from "@/lib/adventures/bundle";
import { makeBundle } from "./fixtures";

const parse = (b: unknown) => parseBundle(JSON.stringify(b));
const errorsOf = (b: unknown): string[] => {
  const r = parse(b);
  return r.ok ? [] : r.errors;
};

describe("bundle schema", () => {
  it("accepts the synthetic bundle", () => {
    const r = parse(makeBundle());
    expect(r.ok).toBe(true);
  });

  it("BUN-1: reports invalid monster, duplicate key and oversized section together", () => {
    const b = makeBundle();
    (b.monsters[0] as any).ac = 99;
    b.chapters.push({ ...b.chapters[0] }); // duplicate key "start"
    b.chapters[0].sections[0].text = "x".repeat(5001);
    const errors = errorsOf(b);
    expect(errors.some((e) => e.startsWith("monsters[0].ac:"))).toBe(true);
    expect(errors.some((e) => e.startsWith("chapters[2].key:"))).toBe(true);
    expect(errors.some((e) => e.startsWith("chapters[0].sections[0].text:"))).toBe(true);
  });

  it("BUN-2: section text boundary 5000/5001, blank text, title 201, 61 sections", () => {
    const ok = makeBundle();
    ok.chapters[0].sections[0].text = "x".repeat(5000);
    expect(parse(ok).ok).toBe(true);

    const long = makeBundle();
    long.chapters[0].sections[0].text = "x".repeat(5001);
    expect(errorsOf(long).join("\n")).toMatch(/chapters\[0\]\.sections\[0\]\.text/);

    const blank = makeBundle();
    blank.chapters[0].sections[0].text = "   ";
    expect(errorsOf(blank).join("\n")).toMatch(/chapters\[0\]\.sections\[0\]\.text/);

    const title = makeBundle();
    title.chapters[0].sections[0].title = "t".repeat(201);
    expect(errorsOf(title).join("\n")).toMatch(/chapters\[0\]\.sections\[0\]\.title/);

    const many = makeBundle();
    many.chapters[0].sections = Array.from({ length: 61 }, () => ({
      kind: "dm-notes" as const,
      text: "n",
    }));
    expect(errorsOf(many).join("\n")).toMatch(/chapters\[0\]\.sections/);
  });

  it("BUN-3: rejects schemaVersion != 1", () => {
    const b: any = makeBundle();
    b.schemaVersion = 2;
    expect(errorsOf(b).join("\n")).toMatch(/schemaVersion/);
  });

  it("BUN-4: rejects bad/long slug and keys and duplicate keys", () => {
    const b = makeBundle();
    b.slug = "Bad Slug";
    b.chapters[0].key = "a".repeat(41);
    b.monsters.push({ ...b.monsters[0] });
    const errors = errorsOf(b).join("\n");
    expect(errors).toMatch(/slug:/);
    expect(errors).toMatch(/chapters\[0\]\.key:/);
    expect(errors).toMatch(/monsters\[1\]\.key:/);

    const dupe = makeBundle();
    dupe.chapters[1].key = dupe.chapters[0].key;
    expect(errorsOf(dupe).join("\n")).toMatch(/chapters\[1\]\.key:.*duplicate/i);
  });

  it("BUN-5: monster hp > maxHp errors at monsters[i].hp; missing passive Perception rejected", () => {
    const b = makeBundle();
    (b.monsters[0] as any).hp = 100;
    expect(errorsOf(b).join("\n")).toMatch(/monsters\[0\]\.hp:/);

    const noPerception = makeBundle();
    (noPerception.monsters[0] as any).senses = { darkvision: "60 ft." };
    expect(errorsOf(noPerception).join("\n")).toMatch(/monsters\[0\]\.senses:.*passive Perception/);
  });

  it("BUN-6: unknown new key and bad count rejected at encounters[i].monsters[j]", () => {
    const b = makeBundle();
    b.encounters[0].monsters[0] = { new: "nope", count: 1 };
    b.encounters[0].monsters[1] = { library: "Goblin", count: 51 };
    const errors = errorsOf(b).join("\n");
    expect(errors).toMatch(/encounters\[0\]\.monsters\[0\]:.*nope/);
    expect(errors).toMatch(/encounters\[0\]\.monsters\[1\]\.count:/);
    const zero = makeBundle();
    zero.encounters[0].monsters[1] = { library: "Goblin", count: 0 };
    expect(errorsOf(zero).join("\n")).toMatch(/count/);
  });

  it("BUN-6b: entry must name exactly one of new / library", () => {
    const b = makeBundle();
    b.encounters[0].monsters[0] = { count: 1 } as any;
    expect(errorsOf(b).join("\n")).toMatch(/encounters\[0\]\.monsters\[0\]/);
  });

  it("BUN-10: unknown properties are rejected so typos cannot silently drop data", () => {
    const top: any = makeBundle();
    top.encouters = [];
    expect(errorsOf(top).join("\n")).toMatch(/encouters/);
    const nested: any = makeBundle();
    nested.chapters[0].sections[0].txt = "x";
    expect(errorsOf(nested).join("\n")).toMatch(/chapters\[0\]\.sections\[0\]/);
  });

  it("BUN-11: an encounter entry with both new and id fails at the id path", () => {
    const b = makeBundle();
    b.encounters[0].monsters[0] = { new: "test-ogre", id: "x", count: 1 } as any;
    expect(errorsOf(b).join("\n")).toMatch(/encounters\[0\]\.monsters\[0\]\.id: "id" is only valid with "library"/);
  });

  it("BUN-9: encounters need a unique valid key", () => {
    const b = makeBundle();
    b.encounters.push({ ...b.encounters[0] });
    expect(errorsOf(b).join("\n")).toMatch(/encounters\[1\]\.key: duplicate key "ambush"/);
    const bad = makeBundle();
    bad.encounters[0].key = "Bad Key";
    expect(errorsOf(bad).join("\n")).toMatch(/encounters\[0\]\.key/);
  });

  it("BUN-7: oversized, invalid JSON and unreadable file give one message each", async () => {
    const big = parseBundle("x".repeat(BUNDLE_MAX_BYTES + 1));
    expect(big).toEqual({ ok: false, errors: [expect.stringMatching(/5 MB/)] });

    const bad = parseBundle("{nope");
    expect(bad.ok).toBe(false);
    if (!bad.ok) expect(bad.errors).toHaveLength(1);

    const leaky = parseBundle('{"chapters": "SECRET-PROSE-TEXT" oops}');
    expect(leaky.ok).toBe(false);
    if (!leaky.ok) expect(JSON.stringify(leaky.errors)).not.toContain("SECRET-PROSE-TEXT");

    const missing = await readBundleFile("/definitely/not/here.json");
    expect(missing.ok).toBe(false);
    if (!missing.ok) expect(missing.errors).toHaveLength(1);

    const dir = await fs.mkdtemp(path.join(os.tmpdir(), "bundle-"));
    try {
      const file = path.join(dir, "adventure.json");
      await fs.writeFile(file, JSON.stringify(makeBundle()));
      const good = await readBundleFile(file);
      expect(good.ok).toBe(true);
      await fs.writeFile(file, "x".repeat(BUNDLE_MAX_BYTES + 1));
      const huge = await readBundleFile(file);
      expect(huge.ok).toBe(false);
    } finally {
      await fs.rm(dir, { recursive: true, force: true });
    }
  });

  it("BUN-8: notes limits and section kind", () => {
    const many = makeBundle();
    many.notes = Array.from({ length: 101 }, () => "n");
    expect(errorsOf(many).join("\n")).toMatch(/notes/);

    const long = makeBundle();
    long.notes = ["x".repeat(501)];
    expect(errorsOf(long).join("\n")).toMatch(/notes\[0\]/);

    const kind = makeBundle();
    (kind.chapters[0].sections[0] as any).kind = "secret";
    expect(errorsOf(kind).join("\n")).toMatch(/chapters\[0\]\.sections\[0\]\.kind/);
  });
});
