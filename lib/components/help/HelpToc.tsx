"use client";

import { useEffect, useState } from "react";

export interface TocHeading {
  id: string;
  text: string;
  depth: number;
}

export function HelpToc({ headings }: { headings: TocHeading[] }) {
  const items = headings.filter((h) => h.depth === 2 || h.depth === 3);
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined" || items.length === 0) {
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((e) => e.isIntersecting);
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "0px 0px -70% 0px" },
    );
    for (const h of items) {
      const el = document.getElementById(h.id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [headings]);

  if (items.length === 0) return null;

  return (
    <nav aria-label="On this page" className="text-sm">
      <h2 className="mb-2 text-xs font-semibold uppercase tracking-wide text-gray-400">
        On This Page
      </h2>
      <ul className="space-y-1">
        {items.map((h) => (
          <li key={h.id} className={h.depth === 3 ? "pl-3" : undefined}>
            <a
              href={`#${h.id}`}
              aria-current={active === h.id ? "true" : undefined}
              className={
                active === h.id
                  ? "text-white"
                  : "text-gray-400 hover:text-white"
              }
            >
              {h.text}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
