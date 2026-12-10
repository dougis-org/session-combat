import {
  resolveContextualHelp,
  type RouteHelpArticle,
} from "@/lib/help/routeContext";
import { enumerateAppRoutes, listAppEntries } from "./appRoutes";

const art = (
  slug: string,
  routes: string[],
  roles: RouteHelpArticle["roles"] = ["shared"],
  order = 0,
): RouteHelpArticle => ({ slug, routes, roles, order });

const DM = { isDM: true, isAdmin: false };
const PLAYER = { isDM: false, isAdmin: false };

describe("resolveContextualHelp matching", () => {
  it("T1 dynamic segment matches wildcard", () => {
    const a = art("dm/combat", ["/campaigns/*/combat"], ["dm"]);
    const r = resolveContextualHelp("/campaigns/abc123/combat", DM, [a]);
    expect(r.primary).toBe(a);
  });

  it("T2 query string, hash and trailing slash ignored", () => {
    const a = art("shared/chars", ["/characters/*"]);
    expect(
      resolveContextualHelp("/characters/xyz/?tab=sheet#top", PLAYER, [a])
        .primary,
    ).toBe(a);
  });

  it("T3 segment count mismatch does not match", () => {
    const a = art("shared/c", ["/campaigns/*"]);
    expect(
      resolveContextualHelp("/campaigns/abc123/combat", DM, [a]).primary,
    ).toBeNull();
  });

  it("T4 unmatched route returns empty result", () => {
    const a = art("shared/c", ["/campaigns"]);
    expect(resolveContextualHelp("/unknown", DM, [a])).toEqual({
      primary: null,
      secondary: [],
    });
  });

  it("T27 root path matches literally", () => {
    const root = art("shared/home", ["/"]);
    const camp = art("shared/camp", ["/campaigns"]);
    const r = resolveContextualHelp("/", DM, [root, camp]);
    expect(r.primary).toBe(root);
    expect(r.secondary).toEqual([]);
  });

  it("wildcard does not match an empty segment", () => {
    const a = art("shared/c", ["/campaigns/*"]);
    expect(resolveContextualHelp("/campaigns//", DM, [a]).primary).toBeNull();
  });
});

describe("resolveContextualHelp ranking", () => {
  it("T5 more specific pattern wins", () => {
    const loose = art("shared/a", ["/campaigns/*/*"]);
    const exact = art("shared/z", ["/campaigns/*/combat"]);
    const r = resolveContextualHelp("/campaigns/a/combat", DM, [loose, exact]);
    expect(r.primary).toBe(exact);
    expect(r.secondary).toEqual([loose]);
  });

  it("T6 DM outranks player article on same route", () => {
    const dm = art("dm/c", ["/combat"], ["dm"]);
    const pl = art("player/c", ["/combat"], ["player"]);
    expect(resolveContextualHelp("/combat", DM, [pl, dm]).primary).toBe(dm);
    expect(resolveContextualHelp("/combat", PLAYER, [dm, pl]).primary).toBe(pl);
  });

  it("active role outranks shared on equal specificity", () => {
    const sh = art("shared/c", ["/combat"], ["shared"], 0);
    const dm = art("dm/c", ["/combat"], ["dm"], 5);
    const r = resolveContextualHelp("/combat", DM, [sh, dm]);
    expect(r.primary).toBe(dm);
    expect(r.secondary).toEqual([sh]);
  });

  it("T7 admin article hidden from non-admin", () => {
    const ad = art("admin/c", ["/combat"], ["admin"]);
    const none = resolveContextualHelp("/combat", DM, [ad]);
    expect(none.primary).toBeNull();
    expect(
      resolveContextualHelp("/combat", { isDM: false, isAdmin: true }, [ad])
        .primary,
    ).toBe(ad);
  });

  it("T28 other-role article hidden", () => {
    const dm = art("dm/c", ["/combat"], ["dm"]);
    const pl = art("player/c", ["/combat"], ["player"]);
    expect(resolveContextualHelp("/combat", PLAYER, [dm]).primary).toBeNull();
    expect(resolveContextualHelp("/combat", DM, [pl]).primary).toBeNull();
  });

  it("T8 secondary is capped at two", () => {
    const list = [1, 2, 3, 4, 5].map((n) =>
      art(`shared/a${n}`, ["/combat"], ["shared"], n),
    );
    const r = resolveContextualHelp("/combat", DM, list);
    expect(r.primary).toBe(list[0]);
    expect(r.secondary).toEqual([list[1], list[2]]);
  });

  it("T9 ties break by order then slug", () => {
    const o2 = art("shared/a", ["/combat"], ["shared"], 2);
    const o1 = art("shared/z", ["/combat"], ["shared"], 1);
    expect(resolveContextualHelp("/combat", DM, [o2, o1]).primary).toBe(o1);
    const b = art("shared/b", ["/combat"], ["shared"], 1);
    const a = art("shared/a2", ["/combat"], ["shared"], 1);
    expect(resolveContextualHelp("/combat", DM, [b, a]).primary).toBe(a);
  });

  it("uses an article's most specific matching route", () => {
    const multi = art("shared/m", ["/campaigns/*/*", "/campaigns/*/combat"]);
    const mid = art("shared/n", ["/campaigns/*/*"], ["shared"], 0);
    const r = resolveContextualHelp("/campaigns/a/combat", DM, [mid, multi]);
    expect(r.primary).toBe(multi);
  });
});

describe("resolveContextualHelp determinism and coverage", () => {
  const pool = [
    art("shared/a", ["/campaigns/*/combat"], ["shared"], 1),
    art("dm/b", ["/campaigns/*/*"], ["dm"], 1),
    art("player/c", ["/campaigns/*/combat"], ["player"], 1),
    art("shared/d", ["/campaigns/*/combat"], ["shared"], 1),
    art("admin/e", ["/campaigns/*/combat"], ["admin"], 0),
  ];

  it("T10 result independent of input order", () => {
    const base = resolveContextualHelp("/campaigns/q/combat", DM, pool);
    const rev = resolveContextualHelp(
      "/campaigns/q/combat",
      DM,
      [...pool].reverse(),
    );
    const shuf = resolveContextualHelp(
      "/campaigns/q/combat",
      DM,
      [pool[3], pool[0], pool[4], pool[2], pool[1]],
    );
    expect(rev).toEqual(base);
    expect(shuf).toEqual(base);
  });

  it("does not mutate the input list", () => {
    const copy = [...pool];
    resolveContextualHelp("/campaigns/q/combat", DM, pool);
    expect(pool).toEqual(copy);
  });

  it("T11 every app route resolves without error", () => {
    const routes = enumerateAppRoutes(listAppEntries());
    expect(routes.length).toBeGreaterThan(0);
    const articles = routes.map((r, i) => art(`shared/r${i}`, [r]));
    for (const route of routes) {
      const path = route.replace(/\*\*/g, "x/y").replace(/\*/g, "sample");
      for (const role of [DM, PLAYER]) {
        const r = resolveContextualHelp(path, role, articles);
        expect(r).toEqual(
          expect.objectContaining({ secondary: expect.any(Array) }),
        );
      }
    }
  });

  it("T12 mean latency under 1 ms for 100 articles", () => {
    const many = Array.from({ length: 100 }, (_, i) =>
      art(`shared/a${i}`, [`/campaigns/*/p${i}`, `/x${i}/*`, `/y${i}`]),
    );
    resolveContextualHelp("/campaigns/a/p5", DM, many);
    const start = performance.now();
    for (let i = 0; i < 1000; i++) {
      resolveContextualHelp("/campaigns/a/p57", DM, many);
    }
    expect((performance.now() - start) / 1000).toBeLessThan(1);
  });
});
