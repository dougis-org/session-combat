/**
 * @jest-environment node
 */
import { parseBundle } from "@/lib/adventures/bundle";
import { planAdventure, type AdventurePlan } from "@/lib/adventures/plan";
import { applyPlan, diffPlan, ApplyError, CollisionError } from "@/lib/adventures/apply";
import type { MonsterTemplate } from "@/lib/types";
import { makeBundle } from "./fixtures";
import { FakeDb } from "./fakeDb";

const T0 = new Date("2026-01-01T00:00:00.000Z");
const T1 = new Date("2026-02-01T00:00:00.000Z");

const goblin = {
  id: "srd-goblin", userId: "GLOBAL", name: "Goblin", size: "small", type: "humanoid",
  ac: 15, hp: 7, maxHp: 7, speed: "30 ft.", challengeRating: 0.25,
  abilityScores: { strength: 8, dexterity: 14, constitution: 10, intelligence: 10, wisdom: 8, charisma: 8 },
  createdAt: new Date(0), updatedAt: new Date(0),
} as MonsterTemplate;

function makePlan(mut?: (b: ReturnType<typeof makeBundle>) => void): AdventurePlan {
  const b = makeBundle();
  mut?.(b);
  const parsed = parseBundle(JSON.stringify(b));
  if (!parsed.ok) throw new Error(parsed.errors.join("; "));
  const r = planAdventure(parsed.bundle, [goblin], T0);
  if (!r.ok) throw new Error(r.errors.join("; "));
  return r.plan;
}

const asDb = (d: FakeDb) => d as any;

describe("diffPlan / applyPlan", () => {
  it("APL-1: second diff reports everything unchanged, ignoring _id and timestamps", async () => {
    const db = new FakeDb();
    const plan = makePlan();
    await applyPlan(plan, asDb(db), await diffPlan(plan, asDb(db)), T0);
    db.collection("campaignTemplates").docs.forEach((d, i) => (d._id = `oid${i}`));
    db.collection("monsterTemplates").docs.forEach((d) => (d.updatedAt = new Date("2030-01-01")));
    const diff = await diffPlan(makePlan(), asDb(db));
    expect(diff.entries.map((e) => e.action)).toEqual(["unchanged", "unchanged"]);
  });

  it("APL-2: changed doc is an update naming fields only", async () => {
    const db = new FakeDb();
    const plan = makePlan();
    await applyPlan(plan, asDb(db), await diffPlan(plan, asDb(db)), T0);
    const changed = makePlan((b) => (b.chapters[0].sections[0].text = "Different secret prose."));
    const diff = await diffPlan(changed, asDb(db));
    const tpl = diff.entries.find((e) => e.collection === "campaignTemplates")!;
    expect(tpl.action).toBe("update");
    expect(tpl.fields).toEqual(["chapters"]);
    expect(JSON.stringify(diff)).not.toContain("Different secret prose");
  });

  it("APL-3: no writes for unchanged docs; updatedAt set only on change", async () => {
    const db = new FakeDb();
    const plan = makePlan();
    await applyPlan(plan, asDb(db), await diffPlan(plan, asDb(db)), T0);
    const before = db.totalWrites;
    const again = await applyPlan(plan, asDb(db), await diffPlan(plan, asDb(db)), T1);
    expect(db.totalWrites).toBe(before);
    expect(again.written).toEqual([]);

    const changed = makePlan((b) => (b.name = "Example Adventure"));
    changed.template.description = "new description";
    await applyPlan(changed, asDb(db), await diffPlan(changed, asDb(db)), T1);
    const tpl = db.collection("campaignTemplates").docs[0];
    expect(tpl.updatedAt).toEqual(T1);
    expect(tpl.createdAt).toEqual(T0);
  });

  it("APL-4: upserts keyed by id+GLOBAL with $setOnInsert createdAt, only derived ids", async () => {
    const db = new FakeDb();
    db.collection("campaignTemplates").docs.push({ id: "other", userId: "GLOBAL", name: "Other" });
    db.collection("monsterTemplates").docs.push({ id: "cm-other-x", userId: "u1", name: "Bystander" });
    const plan = makePlan();
    await applyPlan(plan, asDb(db), await diffPlan(plan, asDb(db)), T0);
    for (const col of db.cols.values()) {
      for (const w of col.writes) {
        expect(w.filter.userId).toBe("GLOBAL");
        expect(w.update.$setOnInsert).toMatchObject({ createdAt: T0 });
        expect(w.update.$setOnInsert).not.toHaveProperty("_id");
      }
    }
    expect(db.collection("campaignTemplates").docs.find((d) => d.id === "other")).toEqual({
      id: "other", userId: "GLOBAL", name: "Other",
    });
    expect(db.collection("monsterTemplates").docs.find((d) => d.id === "cm-other-x")).toBeDefined();
  });

  it("APL-5: case-insensitive name collision under another id aborts before any write", async () => {
    const db = new FakeDb();
    db.collection("campaignTemplates").docs.push({ id: "someone-else", userId: "GLOBAL", name: "EXAMPLE adventure" });
    const plan = makePlan();
    const diff = await diffPlan(plan, asDb(db));
    expect(diff.collisions).toEqual([{ id: "someone-else", name: "EXAMPLE adventure" }]);
    await expect(applyPlan(plan, asDb(db), diff, T0)).rejects.toBeInstanceOf(CollisionError);
    expect(db.totalWrites).toBe(0);
  });

  it("APL-6: orphan cm-<slug>-* monsters warned, never deleted", async () => {
    const db = new FakeDb();
    db.collection("monsterTemplates").docs.push({ id: "cm-example-adventure-gone", userId: "GLOBAL", name: "Gone" });
    const plan = makePlan();
    const diff = await diffPlan(plan, asDb(db));
    expect(diff.orphans).toEqual(["cm-example-adventure-gone"]);
    await applyPlan(plan, asDb(db), diff, T0);
    expect(db.collection("monsterTemplates").docs.some((d) => d.id === "cm-example-adventure-gone")).toBe(true);
  });

  it("APL-7: mid-apply failure reports written ids; monsters written before template", async () => {
    const db = new FakeDb();
    db.collection("campaignTemplates").failOnWriteNumber = 1;
    const plan = makePlan();
    const diff = await diffPlan(plan, asDb(db));
    const err = await applyPlan(plan, asDb(db), diff, T0).catch((e) => e);
    expect(err).toBeInstanceOf(ApplyError);
    expect(err.written).toEqual(["monsterTemplates:cm-example-adventure-test-ogre"]);
    expect(err.message).toContain("simulated write failure");
  });

  it("APL-9: update removes a stale top-level field absent from the plan", async () => {
    const db = new FakeDb();
    const plan = makePlan();
    await applyPlan(plan, asDb(db), await diffPlan(plan, asDb(db)), T0);
    db.collection("campaignTemplates").docs[0].staleField = "old";
    const diff = await diffPlan(plan, asDb(db));
    expect(diff.entries.find((e) => e.collection === "campaignTemplates")).toMatchObject({
      action: "update",
      fields: ["staleField"],
    });
    await applyPlan(plan, asDb(db), diff, T1);
    expect(db.collection("campaignTemplates").docs[0]).not.toHaveProperty("staleField");
  });

  it("APL-10: monster ids that collide across slug/key splits abort with no writes", async () => {
    const db = new FakeDb();
    const a = makePlan((b) => {
      b.slug = "a-b";
      b.monsters[0].key = "c";
      b.encounters[0].monsters[0] = { new: "c", count: 1 };
    });
    await applyPlan(a, asDb(db), await diffPlan(a, asDb(db)), T0);
    const other = makePlan((b) => {
      b.slug = "a";
      b.name = "Other Adventure";
      b.monsters[0].key = "b-c";
      b.encounters[0].monsters[0] = { new: "b-c", count: 1 };
    });
    expect(other.monsters[0].id).toBe(a.monsters[0].id);
    const diff = await diffPlan(other, asDb(db));
    expect(diff.foreignDocs).toEqual([`monsterTemplates:${a.monsters[0].id}`]);
    const before = db.totalWrites;
    await expect(applyPlan(other, asDb(db), diff, T1)).rejects.toBeInstanceOf(CollisionError);
    expect(db.totalWrites).toBe(before);
  });

  it("APL-11: a template id owned by another adventure aborts with no writes", async () => {
    const db = new FakeDb();
    db.collection("campaignTemplates").docs.push({
      id: "adv-example-adventure", userId: "GLOBAL", name: "Unrelated", importedFrom: "other",
    });
    const plan = makePlan();
    const diff = await diffPlan(plan, asDb(db));
    expect(diff.foreignDocs).toEqual(["campaignTemplates:adv-example-adventure"]);
    await expect(applyPlan(plan, asDb(db), diff, T1)).rejects.toBeInstanceOf(CollisionError);
    expect(db.totalWrites).toBe(0);
  });

  it("APL-12: write-time ownership: a doc created or taken over after the diff is never overwritten", async () => {
    const plan = makePlan();
    // created concurrently after the diff said "create"
    const raced = new FakeDb();
    const diff = await diffPlan(plan, asDb(raced));
    raced.collection("monsterTemplates").docs.push({ id: plan.monsters[0].id, userId: "GLOBAL", importedFrom: "other", name: "Theirs" });
    const err = await applyPlan(plan, asDb(raced), diff, T1).catch((e) => e);
    expect(err).toBeInstanceOf(ApplyError);
    expect(raced.collection("monsterTemplates").docs[0].name).toBe("Theirs");

    // taken over after the diff said "update"
    const taken = new FakeDb();
    await applyPlan(plan, asDb(taken), await diffPlan(plan, asDb(taken)), T0);
    const changed = makePlan((b) => (b.monsters[0].ac = 25));
    const diff2 = await diffPlan(changed, asDb(taken));
    taken.collection("monsterTemplates").docs[0].importedFrom = "other";
    const err2 = await applyPlan(changed, asDb(taken), diff2, T1).catch((e) => e);
    expect(err2).toBeInstanceOf(ApplyError);
    expect(taken.collection("monsterTemplates").docs[0].ac).not.toBe(25);
  });

  it("APL-8: template chapters/encounters arrays are replaced on update", async () => {
    const db = new FakeDb();
    const plan = makePlan();
    await applyPlan(plan, asDb(db), await diffPlan(plan, asDb(db)), T0);
    const smaller = makePlan((b) => {
      b.chapters.pop();
      b.encounters = [];
    });
    await applyPlan(smaller, asDb(db), await diffPlan(smaller, asDb(db)), T1);
    const tpl = db.collection("campaignTemplates").docs[0];
    expect(tpl.chapters).toHaveLength(1);
    expect(tpl.encounters).toEqual([]);
  });
});
