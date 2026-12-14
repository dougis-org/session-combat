"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { createHelpSearch } from "@/lib/help/search";
import {
  filterByRole,
  groupByKind,
  isPublic,
  type HelpNavItem,
} from "@/lib/help/navigation";
import type { HelpSearchEntry, HelpSearchRole } from "@/lib/help/types";

const ROLE_OPTIONS: { value: HelpSearchRole; label: string }[] = [
  { value: "all", label: "All" },
  { value: "dm", label: "Dungeon Master" },
  { value: "player", label: "Player" },
];

const QUICKSTARTS = [
  { slug: "dm/quickstart", label: "DM Quickstart" },
  { slug: "player/quickstart", label: "Player Quickstart" },
];

interface Props {
  items: HelpNavItem[];
  searchIndex: HelpSearchEntry[];
}

export function HelpLanding({ items, searchIndex }: Props) {
  const [role, setRole] = useState<HelpSearchRole>("all");
  const [query, setQuery] = useState("");

  const publicItems = useMemo(() => items.filter(isPublic), [items]);
  const publicSlugs = useMemo(
    () => new Set(publicItems.map((i) => i.slug)),
    [publicItems],
  );
  const search = useMemo(
    () => createHelpSearch(searchIndex.filter((e) => publicSlugs.has(e.slug))),
    [searchIndex, publicSlugs],
  );

  const searching = query.trim().length > 0;
  const results = searching ? search(query, role) : [];
  const roleItems = filterByRole(publicItems, role);
  const groups = groupByKind(roleItems);
  const quickstarts = QUICKSTARTS.flatMap((q) => {
    const found = roleItems.find((i) => i.slug === q.slug);
    return found ? [{ ...q, summary: found.summary }] : [];
  });

  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-3xl font-bold text-white">Help Center</h1>
        <p className="mt-2 text-gray-400">
          Guides and references for running and playing sessions.
        </p>
      </header>

      <div className="space-y-4">
        <input
          type="search"
          role="searchbox"
          aria-label="Search help"
          placeholder="Search help"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="w-full rounded border border-gray-700 bg-gray-900 px-4 py-2 text-white placeholder-gray-500 focus:border-blue-500 focus:outline-none"
        />
        <div role="group" aria-label="Filter by role" className="flex flex-wrap gap-2">
          {ROLE_OPTIONS.map((o) => (
            <button
              key={o.value}
              type="button"
              aria-pressed={role === o.value}
              onClick={() => setRole(o.value)}
              className={
                role === o.value
                  ? "rounded bg-blue-600 px-3 py-1 text-sm text-white"
                  : "rounded bg-gray-800 px-3 py-1 text-sm text-gray-300 hover:bg-gray-700"
              }
            >
              {o.label}
            </button>
          ))}
        </div>
      </div>

      {searching ? (
        results.length > 0 ? (
          <ul aria-label="Search results" className="space-y-3">
            {results.map((r) => (
              <li key={r.slug}>
                <Link
                  href={`/help/${r.slug}`}
                  className="font-medium text-blue-400 hover:underline"
                >
                  {r.title}
                </Link>
                <p className="text-sm text-gray-400">{r.summary}</p>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-gray-400">No articles match your search.</p>
        )
      ) : (
        <>
          {quickstarts.length > 0 && (
            <div className="grid gap-4 sm:grid-cols-2">
              {quickstarts.map((q) => (
                <div
                  key={q.slug}
                  className="rounded border border-gray-800 bg-gray-900 p-4"
                >
                  <Link
                    href={`/help/${q.slug}`}
                    className="text-lg font-semibold text-blue-400 hover:underline"
                  >
                    {q.label}
                  </Link>
                  <p className="mt-1 text-sm text-gray-400">{q.summary}</p>
                </div>
              ))}
            </div>
          )}
          {groups.map((g) => (
            <section key={g.kind} aria-labelledby={`kind-${g.kind}`}>
              <h2
                id={`kind-${g.kind}`}
                className="mb-3 text-xl font-semibold text-white"
              >
                {g.label}
              </h2>
              <ul className="space-y-2">
                {g.items.map((a) => (
                  <li key={a.slug}>
                    <Link
                      href={`/help/${a.slug}`}
                      className="text-blue-400 hover:underline"
                    >
                      {a.title}
                    </Link>
                    <p className="text-sm text-gray-400">{a.summary}</p>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </>
      )}
    </div>
  );
}
