import Link from "next/link";
import type { HelpNavItem } from "@/lib/help/navigation";

export function RelatedGuides({ articles }: { articles: HelpNavItem[] }) {
  if (articles.length === 0) return null;
  return (
    <section aria-labelledby="related-guides" className="mt-10">
      <h2 id="related-guides" className="mb-3 text-lg font-semibold">
        Related Guides
      </h2>
      <ul className="space-y-1">
        {articles.map((a) => (
          <li key={a.slug}>
            <Link
              href={`/help/${a.slug}`}
              className="text-blue-400 hover:underline"
            >
              {a.title}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
