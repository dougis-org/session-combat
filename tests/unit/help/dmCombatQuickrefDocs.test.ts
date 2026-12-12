/** @jest-environment node */
import { getAllArticles } from "@/lib/help/registry";
import { renderHelpMarkdown } from "@/lib/help/render";
import { resolveContextualHelp } from "@/lib/help/routeContext";
import { HELP_TIPS } from "@/lib/help/topics";
import { MAX_UPLOAD_BYTES } from "@/app/api/monsters/upload/shared";

const COMBAT_ROUTES = ["/combat", "/campaigns/*/combat"];

interface Spec {
  slug: string;
  roles: string[];
  kind: string;
  order: number;
  routes: string[];
  anchors: string[];
}

const SETUP: Spec = {
  slug: "dm/combat-setup-and-initiative",
  roles: ["dm"],
  kind: "workflow",
  order: 7,
  routes: COMBAT_ROUTES,
  anchors: ["quick-entry-merge", "standalone-vs-campaign"],
};
const HP: Spec = {
  slug: "dm/combat-hp-damage-and-concentration",
  roles: ["dm"],
  kind: "workflow",
  order: 8,
  routes: COMBAT_ROUTES,
  anchors: ["hp-shortcuts", "damage-effects", "concentration"],
};
const CONDITIONS: Spec = {
  slug: "dm/combat-conditions-deathsaves-lair",
  roles: ["dm"],
  kind: "workflow",
  order: 9,
  routes: COMBAT_ROUTES,
  anchors: ["condition-expiry", "death-saves", "lair-and-legendary"],
};
const SHORTCUTS: Spec = {
  slug: "reference/keyboard-shortcuts",
  roles: ["dm", "player", "shared"],
  kind: "quick-ref",
  order: 1,
  routes: ["/combat", "/campaigns/*/combat", "/help"],
  anchors: ["combat-shortcuts", "global-and-chat-shortcuts"],
};
const SCHEMA: Spec = {
  slug: "reference/monster-json-schema",
  roles: ["dm", "admin"],
  kind: "quick-ref",
  order: 2,
  routes: ["/monsters", "/monsters/import"],
  anchors: ["schema", "legendary-and-lair"],
};

const ALL = [SETUP, HP, CONDITIONS, SHORTCUTS, SCHEMA];

const bySlug = (slug: string) => getAllArticles().find((a) => a.slug === slug);
const body = (spec: Spec) => bySlug(spec.slug)!.body;

function expectMetadata(spec: Spec) {
  const a = bySlug(spec.slug);
  expect(a).toBeDefined();
  expect(a!.roles).toEqual(spec.roles);
  expect(a!.kind).toBe(spec.kind);
  expect(a!.order).toBe(spec.order);
  expect(a!.routes).toEqual(spec.routes);
  const declared = Object.keys(a!.anchors ?? {});
  const headingIds = renderHelpMarkdown(a!.body).headings.map((h) => h.id);
  for (const key of spec.anchors) {
    expect(declared).toContain(key);
    expect(headingIds).toContain(key);
    const anchor = a!.anchors![key];
    expect(anchor.title.length).toBeGreaterThan(0);
    expect(anchor.tip.length).toBeGreaterThan(0);
    expect(anchor.tip.length).toBeLessThanOrEqual(260);
  }
}

function expectAll(text: string, patterns: RegExp[]) {
  for (const p of patterns) expect(text).toMatch(p);
}

describe("DM combat guides and quick-reference cheat sheets (#904)", () => {
  it("TC-1 setup and initiative metadata and anchors", () => expectMetadata(SETUP));

  it("TC-2 setup and initiative documents verified mechanics", () => {
    expectAll(body(SETUP), [
      /\/combat/,
      /\/campaigns\/\[id\]\/combat/,
      /Quick Entry/,
      /Roll d20/,
      /Enter Dice Roll/,
      /Enter Total/,
      /unrolled Monsters/,
      /Advantage/,
      /Flat bonus/i,
      /Lair/,
      /Player/,
      /Monster/,
      /Dexterity|DEX/,
      /Lair, then Player, then Monster/,
      /higher Dexterity goes first/i,
      /names are sorted alphabetically/i,
      /renumber/i,
    ]);
  });

  it("TC-3 HP, damage and concentration metadata and anchors", () => expectMetadata(HP));

  it("TC-4 HP, damage and concentration documents verified rules", () => {
    const b = body(HP);
    expectAll(b, [
      /<kbd>Enter<\/kbd>/,
      /<kbd>Shift<\/kbd>\s*\+\s*<kbd>Enter<\/kbd>/,
      /Temp HP/,
      /stack/i,
      /Undo HP/,
      /immunity/i,
      /resistance and vulnerability cancel/i,
      /rounded down|floor/i,
      /doubled|double/i,
      /untyped/i,
      /Rage/,
      /Stoneskin/,
      /Protection from Energy/,
      /Fire Shield \(Warm\)/,
      /Fire Shield \(Chill\)/,
      /Absorb Elements/,
      /Warding Bond/,
      /Custom/,
      /damage type/i,
      /Concentration/,
      /CON Save DC/,
      /max\(10, floor\(damage \/ 2\)\)/,
      /0 HP/,
    ]);
  });

  it("TC-5 conditions, death saves and lair metadata and anchors", () => expectMetadata(CONDITIONS));

  it("TC-6 conditions, death saves and lair documents verified mechanics", () => {
    expectAll(body(CONDITIONS), [
      /duration/i,
      /round/i,
      /Banished/,
      /removed from play/i,
      /Targeting|Add Target/,
      /chip/i,
      /Nat(ural)? 20/i,
      /Nat(ural)? 1/i,
      /maximum HP|max HP/i,
      /critical/i,
      /Lair Actions/,
      /initiative 20/i,
      /charges?/i,
      /Skip/,
      /Legendary Actions/,
      /Restart Round/,
      /End combat\?/i,
      /All players are down/,
      /All monsters are defeated/,
    ]);
  });

  it("TC-7 keyboard shortcuts metadata and anchors", () => expectMetadata(SHORTCUTS));

  it("TC-8 keyboard shortcuts cover Combat, Chat, Modals and Help", () => {
    const b = body(SHORTCUTS);
    const section = (heading: string) => {
      const start = b.indexOf(heading);
      expect(start).toBeGreaterThanOrEqual(0);
      const rest = b.slice(start + heading.length);
      const next = rest.search(/^#{2,3} /m);
      return next === -1 ? rest : rest.slice(0, next);
    };
    const combat = section("## Combat Shortcuts");
    expectAll(combat, [
      /^\| <kbd>Enter<\/kbd> \|/m,
      /<kbd>Shift<\/kbd> \+ <kbd>Enter<\/kbd>/,
      /<kbd>ArrowDown<\/kbd>/,
      /<kbd>Home<\/kbd>/,
      /<kbd>End<\/kbd>/,
    ]);
    const chat = section("### Chat");
    expectAll(chat, [/<kbd>Enter<\/kbd>/, /<kbd>Shift<\/kbd> \+ <kbd>Enter<\/kbd>/, /<kbd>Escape<\/kbd>/]);
    const modals = section("### Modals");
    expectAll(modals, [/<kbd>Escape<\/kbd>/, /<kbd>Tab<\/kbd>/, /<kbd>Shift<\/kbd> \+ <kbd>Tab<\/kbd>/]);
    expectAll(section("### Help"), [/<kbd>\?<\/kbd>/]);
  });

  it("TC-9 monster JSON schema metadata and anchors", () => expectMetadata(SCHEMA));

  it("TC-10 monster JSON schema documents shapes, limits and fields", () => {
    const b = body(SCHEMA);
    expectAll(b, [
      /\[\.\.\.\]/,
      /"monsters"/,
      /5 MB/,
      /`name\|source`/,
      /roll(ed)? back|rollback/i,
      /senses/,
      /conditionImmunities/,
      /lairActions/,
      /legendaryActions/,
      /legendaryActionCount/,
    ]);
    expect(MAX_UPLOAD_BYTES).toBe(5 * 1024 * 1024);
    for (const t of [
      "acid", "bludgeoning", "cold", "fire", "force", "lightning", "necrotic",
      "piercing", "poison", "psychic", "radiant", "slashing", "thunder",
    ]) {
      expect(b).toContain(t);
    }
  });

  it("TC-11 HELP_TIPS mirrors anchors of every new article", () => {
    for (const spec of ALL) {
      const tips = HELP_TIPS[spec.slug as keyof typeof HELP_TIPS];
      expect(tips).toBeDefined();
      const declared = bySlug(spec.slug)!.anchors ?? {};
      expect(Object.keys(tips.anchors).sort()).toEqual(Object.keys(declared).sort());
      for (const key of spec.anchors) {
        const t = (tips.anchors as Record<string, { title: string; tip: string }>)[key];
        expect(t.tip).toBe(declared[key].tip);
        expect(t.title).toBe(declared[key].title);
      }
    }
  });

  describe("TC-13 route context", () => {
    const dm = { isDM: true, isAdmin: false };
    const admin = { isDM: false, isAdmin: true };
    const combatSlugs = [SETUP.slug, HP.slug, CONDITIONS.slug];

    it.each(["/combat", "/campaigns/abc/combat"])("%s resolves DM combat guides", (path) => {
      const r = resolveContextualHelp(path, dm, getAllArticles());
      const slugs = [r.primary?.slug, ...r.secondary.map((a) => a.slug)];
      expect(slugs).toContain(SETUP.slug);
      expect(slugs).toContain(HP.slug);
      expect(slugs.filter((s) => combatSlugs.includes(s as string)).length).toBeGreaterThanOrEqual(2);
    });

    it.each(["/monsters", "/monsters/import"])("%s resolves the monster JSON schema", (path) => {
      for (const viewer of [dm, admin]) {
        const r = resolveContextualHelp(path, viewer, getAllArticles());
        const slugs = [r.primary?.slug, ...r.secondary.map((a) => a.slug)];
        expect(slugs).toContain(SCHEMA.slug);
      }
    });
  });

  describe("TC-14 sanitized HTML", () => {
    it.each(ALL.map((s) => [s.slug, s] as const))("%s renders safely", (_slug, spec) => {
      const { html } = renderHelpMarkdown(body(spec));
      expect(html.length).toBeGreaterThan(0);
      expect(html).not.toMatch(/<script/i);
      expect(html).not.toMatch(/<iframe/i);
      expect(html).not.toMatch(/<style/i);
      expect(html).not.toMatch(/\son\w+\s*=/i);
      for (const m of html.matchAll(/<a\s[^>]*href="([^"]*)"/gi)) {
        expect(m[1]).toMatch(/^(\/help\/|#|https:|mailto:)/);
      }
    });
  });

  describe("voice", () => {
    it.each(ALL.map((x) => [x.slug, x] as const))("%s has no emoji or exclamation marks", (_slug, spec) => {
      const text = body(spec).replace(/\[![A-Z]+\]/g, "");
      expect(text).not.toMatch(/\p{Extended_Pictographic}/u);
      expect(text).not.toContain("!");
    });
  });
});
