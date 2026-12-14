/** @jest-environment node */
import { getAllArticles, getArticleBySlug } from "@/lib/help/registry";
import { resolveContextualHelp } from "@/lib/help/routeContext";
import { renderHelpMarkdown } from "@/lib/help/render";
import { HelpArticleMetaSchema } from "@/lib/help/schema";

type Viewer = { isDM: boolean; isAdmin: boolean };
const PLAYER: Viewer = { isDM: false, isAdmin: false };
const DM: Viewer = { isDM: true, isAdmin: false };

type Spec = {
  slug: string;
  order: number;
  roles: string[];
  anchors: string[];
  body: (string | RegExp)[];
  routes: [string, Viewer][];
};

const SPECS: Spec[] = [
  {
    slug: "troubleshooting/dndbeyond-import-and-sync",
    order: 11,
    roles: ["player", "shared"],
    anchors: ["private-sheet-fails-to-import", "normalization-warnings", "duplicate-name-conflict", "re-sync-resets-hp-and-edits"],
    body: ["Public", "Character already exists", "Overwrite Existing Character", "Sync from D&D Beyond", "Import from D&D Beyond"],
    routes: [
      ["/characters", PLAYER],
      ["/characters/char-1", PLAYER],
    ],
  },
  {
    slug: "troubleshooting/dice-and-session-chat",
    order: 12,
    roles: ["shared"],
    anchors: [
      "send-to-session-chat-does-nothing",
      "percentile-dice-roll-instantly",
      "only-15-dice-are-drawn",
      "dice-animation-does-not-play",
      "chat-shows-reconnecting",
      "who-sees-a-dice-roll",
    ],
    body: ["Send to session chat", "d%", "+{N} more", "WebGL", "Reconnecting…", "Dice Animation", "Auto-send rolls to session chat"],
    routes: [
      ["/campaigns/c1/sessions", PLAYER],
      ["/campaigns/c1/sessions", DM],
      ["/campaigns/c1/combat", PLAYER],
      ["/campaigns/c1/combat", DM],
      ["/profile", PLAYER],
      ["/profile", DM],
    ],
  },
  {
    slug: "troubleshooting/multiplayer-and-permissions",
    order: 13,
    roles: ["shared"],
    anchors: ["combat-is-per-user", "attach-a-character-to-the-party", "force-end-a-stuck-session", "you-need-to-be-online"],
    body: ["/campaigns/[id]/combat", "Members", "Assign Your Characters to This Party", "Force end (recovery)", "online"],
    routes: [
      ["/campaigns", PLAYER],
      ["/campaigns/c1", PLAYER],
      ["/invitations", PLAYER],
    ],
  },
  {
    slug: "troubleshooting/monsters-and-spells",
    order: 14,
    roles: ["dm", "admin"],
    anchors: ["global-monsters-are-read-only", "json-import-is-rejected", "legendary-and-lair-actions", "open5e-sync-is-admin-only"],
    body: ["Copy", "5 MB", "skipped", "Legendary", "Lair", "Open5e"],
    routes: [
      ["/monsters", DM],
      ["/monsters/import", DM],
      ["/spells", DM],
      ["/spells/import", DM],
    ],
  },
];

const EMOJI = /\p{Extended_Pictographic}/u;

describe("troubleshooting docs (#907)", () => {
  const articles = getAllArticles();

  describe.each(SPECS)("$slug", (spec) => {
    const article = getArticleBySlug(spec.slug);

    it("exists with the expected metadata", () => {
      expect(article).toBeDefined();
      expect(article?.kind).toBe("troubleshooting");
      expect(article?.order).toBe(spec.order);
      expect(article?.roles).toEqual(spec.roles);
    });

    it("documents every failure mode (anchors + body literals)", () => {
      expect(Object.keys(article?.anchors ?? {}).sort()).toEqual([...spec.anchors].sort());
      for (const lit of spec.body) expect(article?.body).toContain(lit);
    });

    it.each(spec.routes)("resolves on %s", (route, viewer) => {
      // Isolate from unrelated articles so the three-article contextual cap
      // cannot hide this one as other docs land on the same route.
      const ctx = resolveContextualHelp(route, viewer, articles.filter((a) => a.kind === "troubleshooting"));
      const slugs = [ctx.primary, ...ctx.secondary].flatMap((a) => (a ? [a.slug] : []));
      expect(slugs).toContain(spec.slug);
    });

    it("satisfies schema limits and brand voice", () => {
      const { body, ...meta } = article as NonNullable<typeof article>;
      expect(HelpArticleMetaSchema.safeParse(meta).success).toBe(true);
      const anchorText = Object.values(article?.anchors ?? {}).flatMap((a) => [a.title, a.tip]);
      const all = [article?.title, article?.summary, body, ...anchorText].join("\n");
      expect(all).not.toMatch(EMOJI);
      expect(all.replace(/^> \[!(WARNING|NOTE|TIP)\]/gm, "")).not.toContain("!");
    });

    it("renders sanitized HTML with heading ids for each anchor", () => {
      const { html } = renderHelpMarkdown(article?.body ?? "");
      for (const id of spec.anchors) expect(html).toContain(`id="${id}"`);
      expect(html).not.toMatch(/<script|onerror=|onload=|javascript:/i);
    });
  });

  describe("role visibility and ranking", () => {
    const slugsFor = (route: string, viewer: Viewer) => {
      const ctx = resolveContextualHelp(route, viewer, articles);
      return [ctx.primary, ...ctx.secondary].flatMap((a) => (a ? [a.slug] : []));
    };
    const ADMIN: Viewer = { isDM: false, isAdmin: true };

    it("monsters-and-spells shows for DM and admin, not for players", () => {
      expect(slugsFor("/monsters", ADMIN)).toContain("troubleshooting/monsters-and-spells");
      expect(slugsFor("/monsters", PLAYER)).not.toContain("troubleshooting/monsters-and-spells");
    });

    it("dndbeyond article shows for DM viewers too (shared role)", () => {
      expect(slugsFor("/characters", DM)).toContain("troubleshooting/dndbeyond-import-and-sync");
    });

    it("workflow articles outrank troubleshooting on the same route", () => {
      const pick = (slugs: string[]) => articles.filter((x) => slugs.includes(x.slug));
      expect(
        resolveContextualHelp(
          "/characters",
          PLAYER,
          pick(["player/characters-and-dndbeyond", "troubleshooting/dndbeyond-import-and-sync"]),
        ).primary?.slug,
      ).toBe("player/characters-and-dndbeyond");
      expect(
        resolveContextualHelp(
          "/monsters/import",
          ADMIN,
          pick(["dm/monsters-and-encounters", "troubleshooting/monsters-and-spells"]),
        ).primary?.slug,
      ).toBe("dm/monsters-and-encounters");
    });
  });
});
