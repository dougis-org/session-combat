import type { Metadata } from "next";
import { HelpLanding } from "@/lib/components/help/HelpLanding";
import { getAllArticles, getSearchIndex } from "@/lib/help/registry";
import { isPublic, type HelpNavItem } from "@/lib/help/navigation";

export function generateMetadata(): Metadata {
  return {
    title: "Help Center | Session Combat",
    description:
      "Guides and references for running combat and playing in Session Combat.",
  };
}

export default function HelpPage() {
  const articles = getAllArticles().filter(isPublic);
  const items: HelpNavItem[] = articles.map((a) => ({
    slug: a.slug,
    title: a.title,
    summary: a.summary,
    roles: a.roles,
    kind: a.kind,
    order: a.order,
    related: a.related,
  }));
  const slugs = new Set(items.map((i) => i.slug));
  const searchIndex = getSearchIndex().filter((e) => slugs.has(e.slug));
  return <HelpLanding items={items} searchIndex={searchIndex} />;
}
