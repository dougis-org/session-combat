/**
 * @jest-environment node
 */
import { parseBundle } from "@/lib/adventures/bundle";
import { planAdventure } from "@/lib/adventures/plan";
import { validateChapterSections } from "@/lib/utils/campaignGuide";
import type { MonsterTemplate } from "@/lib/types";
import { makeBundle } from "./fixtures";

const NOW = new Date("2026-01-01T00:00:00.000Z");

function lib(over: Partial<MonsterTemplate> & { id: string; name: string }): MonsterTemplate {
  return {
    userId: "GLOBAL",
    isGlobal: true,
    source: "Library",
    size: "small",
    type: "humanoid",
    ac: 15,
    hp: 7,
    maxHp: 7,
    speed: "30 ft.",
    abilityScores: {
      strength: 8,
      dexterity: 14,
      constitution: 10,
      intelligence: 10,
      wisdom: 8,
      charisma: 8,
    },
    challengeRating: 0.25,
    createdAt: new Date(0),
    updatedAt: new Date(0),
    ...over,
  } as MonsterTemplate;
}

const goblin = lib({ id: "srd-goblin", name: "Goblin" });

function plan(bundleOver?: (b: ReturnType<typeof makeBundle>) => void, library = [goblin]) {
  const b = makeBundle();
  bundleOver?.(b);
  const parsed = parseBundle(JSON.stringify(b));
  if (!parsed.ok) throw new Error(parsed.errors.join("; "));
  return planAdventure(parsed.bundle, library, NOW);
}

describe("planAdventure", () => {
  it("PLN-1: deterministic ids and 1-based order", () => {
    const r = plan();
    if (!r.ok) throw new Error(r.errors.join("; "));
    const { template, monsters } = r.plan;
    expect(template.id).toBe("adv-example-adventure");
    expect(template.userId).toBe("GLOBAL");
    expect(template.isGlobal).toBe(true);
    expect(template.chapters.map((c) => [c.id, c.order])).toEqual([
      ["adv-example-adventure-start", 1],
      ["adv-example-adventure-finale", 2],
    ]);
    expect(template.chapters[0].sections!.map((s) => s.id)).toEqual([
      "adv-example-adventure-start-s1",
      "adv-example-adventure-start-s2",
    ]);
    expect(monsters.map((m) => m.id)).toEqual(["cm-example-adventure-test-ogre"]);
    expect(template.encounters![0].id).toBe("adv-example-adventure-e-ambush");
  });

  it("PLN-2: SRD preferred over custom of same name, case-insensitive", () => {
    const custom = lib({ id: "cm-goblin", name: "goblin" });
    const r = plan(undefined, [custom, goblin]);
    if (!r.ok) throw new Error(r.errors.join("; "));
    const goblins = r.plan.template.encounters![0].monsters.filter((m) => m.name === "Goblin");
    expect(goblins).toHaveLength(3);
    expect(goblins[0].templateId).toBe("srd-goblin");
  });

  it("PLN-3: zero matches and ambiguity name ref and candidates", () => {
    const none = plan(undefined, []);
    expect(none.ok).toBe(false);
    if (!none.ok) expect(none.errors.join("\n")).toMatch(/encounters\[0\]\.monsters\[1\].*"Goblin"/);

    const a = lib({ id: "cm-goblin-a", name: "Goblin" });
    const b = lib({ id: "cm-goblin-b", name: "Goblin" });
    const amb = plan(undefined, [a, b]);
    expect(amb.ok).toBe(false);
    if (!amb.ok) {
      expect(amb.errors.join("\n")).toContain("cm-goblin-a");
      expect(amb.errors.join("\n")).toContain("cm-goblin-b");
    }
  });

  it("PLN-4: explicit id overrides ambiguity", () => {
    const a = lib({ id: "cm-goblin-a", name: "Goblin" });
    const b = lib({ id: "cm-goblin-b", name: "Goblin" });
    const r = plan((bundle) => {
      (bundle.encounters[0].monsters[1] as any).id = "cm-goblin-b";
    }, [a, b]);
    if (!r.ok) throw new Error(r.errors.join("; "));
    expect(r.plan.template.encounters![0].monsters[1].templateId).toBe("cm-goblin-b");
  });

  it("PLN-5: embedded monsters stripped, full hp, deterministic ids, counts expanded", () => {
    const r = plan();
    if (!r.ok) throw new Error(r.errors.join("; "));
    const ms = r.plan.template.encounters![0].monsters;
    expect(ms.map((m) => m.id)).toEqual([
      "adv-example-adventure-e-ambush-m1",
      "adv-example-adventure-e-ambush-m2",
      "adv-example-adventure-e-ambush-m3",
      "adv-example-adventure-e-ambush-m4",
    ]);
    expect(ms[0].templateId).toBe("cm-example-adventure-test-ogre");
    for (const m of ms) {
      expect(m).not.toHaveProperty("userId");
      expect(m).not.toHaveProperty("isGlobal");
      expect(m).not.toHaveProperty("source");
      expect(m.hp).toBe(m.maxHp);
    }
  });

  it("PLN-6: new monsters are GLOBAL with source = adventure name and XP", () => {
    const r = plan();
    if (!r.ok) throw new Error(r.errors.join("; "));
    const m = r.plan.monsters[0];
    expect(m.userId).toBe("GLOBAL");
    expect(m.isGlobal).toBe(true);
    expect(m.source).toBe("Example Adventure");
    expect(m.experiencePoints).toBe(450);
    expect(m.createdAt).toEqual(NOW);
    expect(m.updatedAt).toEqual(NOW);
  });

  it("PLN-7: derived sections pass shared validation", () => {
    const r = plan();
    if (!r.ok) throw new Error(r.errors.join("; "));
    for (const c of r.plan.template.chapters) {
      expect(() => validateChapterSections(c.sections, c.id)).not.toThrow();
    }
  });

  it("PLN-9: total encounter expansion is bounded before allocation", () => {
    const b = makeBundle();
    b.encounters = Array.from({ length: 11 }, (_, i) => ({
      key: `e${i}`,
      name: `E${i}`,
      monsters: [{ new: "test-ogre", count: 50 }],
    })) as typeof b.encounters;
    const parsed = parseBundle(JSON.stringify(b));
    if (!parsed.ok) throw new Error(parsed.errors.join("; "));
    const r = planAdventure(parsed.bundle, [], NOW);
    expect(r.ok).toBe(false);
    if (!r.ok) expect(r.errors.join("\n")).toMatch(/exceeds the limit of 500/);
  });

  it("PLN-10: encounter ids follow keys, so reordering keeps identity", () => {
    const b = makeBundle();
    b.encounters.push({ key: "second", name: "Second", monsters: [{ library: "Goblin", count: 1 }] } as any);
    const parsed = parseBundle(JSON.stringify(b));
    if (!parsed.ok) throw new Error(parsed.errors.join("; "));
    const flipped = { ...parsed.bundle, encounters: [...parsed.bundle.encounters].reverse() };
    const ids = (bundle: typeof parsed.bundle) => {
      const r = planAdventure(bundle, [lib({ id: "srd-goblin", name: "Goblin" })], NOW);
      if (!r.ok) throw new Error(r.errors.join("; "));
      return Object.fromEntries(r.plan.template.encounters!.map((e) => [e.name, e.id]));
    };
    expect(ids(flipped)).toEqual(ids(parsed.bundle));
  });

  it("PLN-8: deterministic and free of I/O", () => {
    const a = plan();
    const b = plan();
    expect(a).toEqual(b);
  });
});
