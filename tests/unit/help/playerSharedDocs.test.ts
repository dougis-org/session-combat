/** @jest-environment node */
import { getAllArticles } from "@/lib/help/registry";
import { getWorkflowNeighbors } from "@/lib/help/navigation";
import { resolveContextualHelp } from "@/lib/help/routeContext";
import { renderHelpMarkdown } from "@/lib/help/render";

type Spec = {
  slug: string;
  kind: "workflow" | "reference";
  role: "player" | "shared";
  order: number;
  routes: string[];
  anchors: string[];
  body: (string | RegExp)[];
};

const SPECS: Spec[] = [
  {
    slug: "player/quickstart",
    kind: "workflow",
    role: "player",
    order: 1,
    routes: ["/campaigns"],
    anchors: ["join-and-play"],
    body: [
      /Create Account/,
      /Build or Import Character/,
      /Accept Campaign Invite/,
      /Assign Character to Party/,
      /Open Chat & Roll Dice/,
    ],
  },
  {
    slug: "player/characters-and-dndbeyond",
    kind: "workflow",
    role: "player",
    order: 2,
    routes: ["/characters", "/characters/*"],
    anchors: ["dndbeyond-import", "resync-overwrite"],
    body: [
      /sense range/i,
      /multiclass/i,
      /Public/,
      /Import from D&D Beyond/,
      /Overwrite Existing Character/,
      /Full Replacement/,
      /temporary HP/i,
      /local edits/i,
      /active conditions/i,
    ],
  },
  {
    slug: "player/joining-campaigns-and-parties",
    kind: "workflow",
    role: "player",
    order: 3,
    routes: ["/invitations", "/campaigns", "/campaigns/*", "/campaigns/*/sessions"],
    anchors: ["assign-party"],
    body: [
      /Invitations \(N\)/,
      /\/invitations/,
      /Open Campaign/,
      /Assign Your Characters to This Party/,
      /Create or Import Character/,
      /Members/,
      /Session Log/,
      /Session Journal/,
    ],
  },
  {
    slug: "shared/account-and-preferences",
    kind: "reference",
    role: "shared",
    order: 1,
    routes: ["/register", "/login", "/forgot-password", "/reset-password", "/profile"],
    anchors: ["username-rules", "profile-settings"],
    body: [
      /4 to 20|4-20|4–20/,
      /reserved/i,
      /At least 8 characters/,
      /\/forgot-password/,
      /\/reset-password/,
      /Dice Animation/,
      /Dice Surface/,
      /Dice Material/,
      /Auto-send rolls to session chat/,
      /Pin chat by default/,
      /Auto-scroll to next combatant/,
      /Show inline help hints/,
      /email address/i,
    ],
  },
  {
    slug: "shared/campaign-chat-and-dice",
    kind: "reference",
    role: "shared",
    order: 2,
    routes: ["/campaigns/*", "/campaigns/*/sessions", "/campaigns/*/combat"],
    anchors: ["visibility", "dice-fab"],
    body: [
      /Group/,
      /DM-only/,
      /Whisper/,
      /recipient/i,
      /\bMod\b/,
      /15 dice/,
      /Whisper recipient/,
      /Send to session chat/,
      /active session/i,
      /\/campaigns\/\[id\]\/combat/,
    ],
  },
  {
    slug: "shared/spell-reference",
    kind: "reference",
    role: "shared",
    order: 3,
    routes: ["/spells"],
    anchors: ["spell-filters"],
    body: [/Spells/, /\/spells/, /school/i, /Concentration/, /standalone/i],
  },
];

const articles = () => getAllArticles();
const bySlug = (s: string) => articles().find((a) => a.slug === s);
const PLAYER = { isDM: false, isAdmin: false };

describe.each(SPECS)("$slug", (spec) => {
  it("loads with the contracted frontmatter", () => {
    const a = bySlug(spec.slug);
    expect(a).toBeDefined();
    expect(a!.roles).toEqual([spec.role]);
    expect(a!.kind).toBe(spec.kind);
    expect(a!.order).toBe(spec.order);
    expect(a!.routes).toEqual(spec.routes);
  });

  it("documents the Phase 5 UI accurately", () => {
    const a = bySlug(spec.slug)!;
    for (const m of spec.body) {
      if (typeof m === "string") expect(a.body).toContain(m);
      else expect(a.body).toMatch(m);
    }
  });

  it("declares bounded anchors that match rendered heading ids", () => {
    const a = bySlug(spec.slug)!;
    const declared = Object.keys(a.anchors ?? {});
    expect(declared.sort()).toEqual([...spec.anchors].sort());
    const ids = renderHelpMarkdown(a.body).headings.map((h) => h.id);
    for (const key of declared) {
      expect(ids).toContain(key);
      expect(a.anchors![key].tip.length).toBeLessThanOrEqual(260);
    }
  });

  it("renders sanitized html with unique heading ids", () => {
    const a = bySlug(spec.slug)!;
    const { html, headings } = renderHelpMarkdown(a.body);
    expect(html.length).toBeGreaterThan(0);
    expect(html).not.toMatch(/<script/i);
    expect(html).not.toMatch(/\son\w+=/i);
    const ids = headings.map((h) => h.id);
    expect(ids.every((i) => i.length > 0)).toBe(true);
    expect(new Set(ids).size).toBe(ids.length);
  });
});

describe("contextual route resolution", () => {
  const CASES: [string, string][] = [
    ["/campaigns", "player/quickstart"],
    ["/invitations", "player/joining-campaigns-and-parties"],
    ["/campaigns/abc", "player/joining-campaigns-and-parties"],
    ["/campaigns/abc/sessions", "player/joining-campaigns-and-parties"],
    ["/characters", "player/characters-and-dndbeyond"],
    ["/characters/abc", "player/characters-and-dndbeyond"],
    ["/register", "shared/account-and-preferences"],
    ["/profile", "shared/account-and-preferences"],
    ["/campaigns/abc/combat", "reference/keyboard-shortcuts"],
    ["/spells", "shared/spell-reference"],
  ];

  it.each(CASES)("%s -> %s", (path, primary) => {
    expect(resolveContextualHelp(path, PLAYER, articles()).primary?.slug).toBe(primary);
  });

  it("/campaigns/abc/combat lists the chat guide as secondary", () => {
    const r = resolveContextualHelp("/campaigns/abc/combat", PLAYER, articles());
    expect(r.secondary.map((a) => a.slug)).toContain("shared/campaign-chat-and-dice");
  });

  it("/campaigns lists the invite guide as secondary", () => {
    const r = resolveContextualHelp("/campaigns", PLAYER, articles());
    expect(r.secondary.map((a) => a.slug)).toContain("player/joining-campaigns-and-parties");
  });
});

describe("workflow stepper", () => {
  it("chains the three player guides in order", () => {
    const order = [
      "player/quickstart",
      "player/characters-and-dndbeyond",
      "player/joining-campaigns-and-parties",
    ];
    const items = articles();
    order.forEach((slug, i) => {
      const n = getWorkflowNeighbors(items, slug);
      expect(n.prev?.slug).toBe(order[i - 1]);
      expect(n.next?.slug).toBe(order[i + 1]);
    });
  });
});
