/**
 * Pure resolver from a live App Router pathname + viewer role to ranked help
 * articles. No React or next/navigation imports; callers pass `usePathname()`.
 */
import type { HelpArticleMeta } from "./schema";

export type RouteHelpArticle = Pick<
  HelpArticleMeta,
  "slug" | "roles" | "routes" | "order"
>;

export interface HelpViewer {
  isDM: boolean;
  isAdmin: boolean;
}

export interface ContextualHelp<T extends RouteHelpArticle> {
  primary: T | null;
  secondary: T[];
}

export const MAX_SECONDARY_HELP = 2;

function segments(path: string): string[] {
  const clean = path.split("#")[0].split("?")[0];
  return clean.split("/").filter(Boolean);
}

/** Literal-segment count when `pattern` matches `target`, else -1. */
function matchScore(pattern: string[], target: string[]): number {
  if (pattern.length !== target.length) return -1;
  let literals = 0;
  for (let i = 0; i < pattern.length; i++) {
    if (pattern[i] === "*") {
    } else if (pattern[i] === target[i]) {
      literals++;
    } else {
      return -1;
    }
  }
  return literals;
}

function rolePriority(
  roles: RouteHelpArticle["roles"],
  active: "dm" | "player",
  isAdmin: boolean,
): number {
  if (roles.includes(active)) return 0;
  if (roles.includes("shared")) return 1;
  if (isAdmin && roles.includes("admin")) return 2;
  return -1;
}

export function resolveContextualHelp<T extends RouteHelpArticle>(
  pathname: string,
  viewer: HelpViewer,
  articles: readonly T[],
): ContextualHelp<T> {
  const target = segments(pathname);
  const active = viewer.isDM ? "dm" : "player";
  const ranked: { a: T; score: number; role: number }[] = [];
  for (const a of articles) {
    const role = rolePriority(a.roles, active, viewer.isAdmin);
    if (role < 0) continue;
    let score = -1;
    for (const r of a.routes) score = Math.max(score, matchScore(segments(r), target));
    if (score >= 0) ranked.push({ a, score, role });
  }
  ranked.sort(
    (x, y) =>
      y.score - x.score ||
      x.role - y.role ||
      x.a.order - y.a.order ||
      (x.a.slug < y.a.slug ? -1 : x.a.slug > y.a.slug ? 1 : 0),
  );
  const list = ranked.map((r) => r.a);
  return {
    primary: list[0] ?? null,
    secondary: list.slice(1, 1 + MAX_SECONDARY_HELP),
  };
}
