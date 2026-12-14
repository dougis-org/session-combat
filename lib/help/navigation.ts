/**
 * Pure, client-safe navigation helpers over help article metadata.
 * No fs / markdown imports so they can be used from client components.
 */
import type { HelpRole, HelpSearchRole } from "./types";

export type HelpKind =
  | "workflow"
  | "reference"
  | "quick-ref"
  | "troubleshooting";

export interface HelpNavItem {
  slug: string;
  title: string;
  summary: string;
  roles: HelpRole[];
  kind: HelpKind;
  order: number;
  related: string[];
}

export interface HelpKindGroup<T extends HelpNavItem = HelpNavItem> {
  kind: HelpKind;
  label: string;
  items: T[];
}

export const KIND_ORDER: readonly HelpKind[] = [
  "workflow",
  "reference",
  "quick-ref",
  "troubleshooting",
];

export const KIND_LABELS: Record<HelpKind, string> = {
  workflow: "Workflows",
  reference: "Feature Reference",
  "quick-ref": "Quick Reference",
  troubleshooting: "Troubleshooting",
};

const byOrderThenSlug = (a: HelpNavItem, b: HelpNavItem) =>
  a.order - b.order || a.slug.localeCompare(b.slug);

/** Articles whose roles are only `admin` are never published. */
export function isPublic(item: Pick<HelpNavItem, "roles">): boolean {
  return item.roles.some((r) => r !== "admin");
}

export function filterByRole<T extends Pick<HelpNavItem, "roles">>(
  items: T[],
  role: HelpSearchRole,
): T[] {
  if (role === "all") return items;
  return items.filter(
    (i) => i.roles.includes(role) || i.roles.includes("shared"),
  );
}

export function groupByKind<T extends HelpNavItem>(
  items: T[],
): HelpKindGroup<T>[] {
  return KIND_ORDER.map((kind) => ({
    kind,
    label: KIND_LABELS[kind],
    items: items.filter((i) => i.kind === kind).sort(byOrderThenSlug),
  })).filter((g) => g.items.length > 0);
}

/** Sidebar sections: public articles grouped by kind. */
export function buildSidebar<T extends HelpNavItem>(
  items: T[],
): HelpKindGroup<T>[] {
  return groupByKind(items.filter(isPublic));
}

const topSegment = (slug: string) => slug.split("/")[0];

export function getWorkflowNeighbors<T extends HelpNavItem>(
  items: T[],
  slug: string,
): { prev?: T; next?: T } {
  const current = items.find((i) => i.slug === slug);
  if (!current || current.kind !== "workflow") return {};
  const siblings = items
    .filter(
      (i) =>
        i.kind === "workflow" &&
        isPublic(i) &&
        topSegment(i.slug) === topSegment(slug),
    )
    .sort(byOrderThenSlug);
  const idx = siblings.findIndex((i) => i.slug === slug);
  if (idx < 0) return {};
  const out: { prev?: T; next?: T } = {};
  if (idx > 0) out.prev = siblings[idx - 1];
  if (idx < siblings.length - 1) out.next = siblings[idx + 1];
  return out;
}

export function getRelatedArticles<T extends HelpNavItem>(
  items: T[],
  article: Pick<HelpNavItem, "related">,
): T[] {
  const bySlug = new Map(items.filter(isPublic).map((i) => [i.slug, i]));
  return article.related.flatMap((s) => {
    const found = bySlug.get(s);
    return found ? [found] : [];
  });
}
