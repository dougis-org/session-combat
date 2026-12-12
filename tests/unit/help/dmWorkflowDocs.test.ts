/** @jest-environment node */
import { getAllArticles, getSearchIndex } from "@/lib/help/registry";
import { getWorkflowNeighbors } from "@/lib/help/navigation";
import { resolveContextualHelp } from "@/lib/help/routeContext";
import { createHelpSearch } from "@/lib/help/search";
import { HELP_TIPS } from "@/lib/help/topics";

const SLUGS = [
  "dm/quickstart",
  "dm/campaigns-and-parties",
  "dm/inviting-players",
  "dm/monsters-and-encounters",
  "dm/prompts-library-and-guide",
  "dm/running-live-sessions",
] as const;

const DM = { isDM: true, isAdmin: false };
const articles = () => getAllArticles();
const bySlug = (s: string) => articles().find((a) => a.slug === s);

describe.each(SLUGS.map((s, i) => [s, i + 1] as const))("%s", (slug, order) => {
  it("T1 loads as a DM workflow with rendered html", () => {
    const a = bySlug(slug);
    expect(a).toBeDefined();
    expect(a!.kind).toBe("workflow");
    expect(a!.roles).toContain("dm");
    expect(a!.order).toBe(order);
    expect(a!.html.length).toBeGreaterThan(0);
    expect(a!.keywords.length).toBeGreaterThan(0);
  });
});

const ROUTES: [string, string, string | null][] = [
  ["/campaigns", "dm/quickstart", "dm/campaigns-and-parties"],
  ["/", "dm/quickstart", null],
  ["/parties", "dm/campaigns-and-parties", null],
  ["/campaigns/c1", "dm/inviting-players", null],
  ["/monsters", "reference/monster-json-schema", "dm/monsters-and-encounters"],
  ["/encounters", "dm/monsters-and-encounters", null],
  ["/campaigns/c1/encounters", "dm/monsters-and-encounters", null],
  ["/campaigns/c1/prompts", "dm/prompts-library-and-guide", null],
  ["/campaigns/c1/library", "dm/prompts-library-and-guide", null],
  ["/campaigns/c1/guide", "dm/prompts-library-and-guide", null],
  ["/campaigns/c1/sessions", "dm/running-live-sessions", null],
];

describe("routes", () => {
  it.each(ROUTES)("T3 %s -> %s", (path, primary, secondary) => {
    const r = resolveContextualHelp(path, DM, articles());
    expect(r.primary?.slug).toBe(primary);
    if (secondary) expect(r.secondary.map((a) => a.slug)).toContain(secondary);
  });

  it("T3/T4 /spells/import for DM and admin", () => {
    expect(resolveContextualHelp("/spells/import", DM, articles()).primary?.slug).toBe(
      "dm/monsters-and-encounters",
    );
    expect(
      resolveContextualHelp("/spells/import", { isDM: false, isAdmin: true }, articles()).primary
        ?.slug,
    ).toBe("dm/monsters-and-encounters");
  });

  it("T3/T4 /monsters/import for DM and admin lists both monster guides", () => {
    for (const viewer of [DM, { isDM: false, isAdmin: true }]) {
      const r = resolveContextualHelp("/monsters/import", viewer, articles());
      const slugs = [r.primary?.slug, ...r.secondary.map((a) => a.slug)];
      expect(slugs).toContain("dm/monsters-and-encounters");
      expect(slugs).toContain("reference/monster-json-schema");
    }
  });
});

describe("stepper", () => {
  it("T2 chains the six guides in order, continuing into the combat guides", () => {
    const items = articles();
    const chain = [
      ...SLUGS,
      "dm/combat-setup-and-initiative",
      "dm/combat-hp-damage-and-concentration",
      "dm/combat-conditions-deathsaves-lair",
    ];
    SLUGS.forEach((slug, i) => {
      const a = items.find((x) => x.slug === slug)!;
      const n = getWorkflowNeighbors(items, a.slug);
      expect(n.prev?.slug).toBe(chain[i - 1]);
      expect(n.next?.slug).toBe(chain[i + 1]);
    });
  });
});

describe("anchors and content", () => {
  it("T5 force-end anchor tip", () => {
    const a = HELP_TIPS["dm/running-live-sessions"].anchors as Record<
      string,
      { title: string; tip: string }
    >;
    expect(a["force-end"].title).toBeTruthy();
    expect(a["force-end"].tip.length).toBeGreaterThan(0);
    expect(a["force-end"].tip.length).toBeLessThanOrEqual(260);
    expect(a["force-end"].tip.toLowerCase()).toMatch(/stuck/);
  });

  it.each(SLUGS)("declared anchors on %s are exported in HELP_TIPS", (slug) => {
    const declared = Object.keys(bySlug(slug)!.anchors ?? {});
    expect(declared.length).toBeGreaterThan(0);
    const tips = HELP_TIPS[slug].anchors as Record<string, { tip: string }>;
    for (const id of declared) {
      expect(tips[id].tip.length).toBeLessThanOrEqual(260);
    }
  });

  it("T6 documents Phase 5 behaviours", () => {
    const body = (s: string) => bySlug(s)!.body;
    expect(body("dm/campaigns-and-parties")).toMatch(/DM Notes/);
    expect(body("dm/campaigns-and-parties")).toMatch(/DM-only/);
    const p = body("dm/prompts-library-and-guide");
    expect(p).toMatch(/Prompts/);
    expect(p).toMatch(/DM-only/);
    expect(p).toMatch(/Guide/);
    const l = body("dm/running-live-sessions");
    expect(l).toMatch(/Force end \(recovery\)/);
    expect(l).toMatch(/Whisper/);
    expect(l).toMatch(/Start Session/);
    expect(l).toMatch(/End Session/);
  });

  it("T9 search finds DM guides", () => {
    const search = createHelpSearch(getSearchIndex());
    const cases: [string, string][] = [
      ["quickstart", "dm/quickstart"],
      ["invite", "dm/inviting-players"],
      ["monster json", "dm/monsters-and-encounters"],
      ["chapter guide", "dm/prompts-library-and-guide"],
      ["force end", "dm/running-live-sessions"],
    ];
    for (const [q, slug] of cases) {
      const hits = search(q, "dm");
      expect(hits.map((h: { slug: string }) => h.slug)).toContain(slug);
    }
  });
});
