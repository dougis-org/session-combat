"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { HelpKindGroup } from "@/lib/help/navigation";

export function HelpSidebar({ groups }: { groups: HelpKindGroup[] }) {
  const pathname = usePathname();
  return (
    <nav aria-label="Help articles" className="space-y-5 text-sm">
      {groups.map((group) => (
        <div key={group.kind}>
          <h2 className="mb-2 text-xs font-semibold uppercase tracking-wide text-gray-400">
            {group.label}
          </h2>
          <ul className="space-y-1">
            {group.items.map((a) => {
              const href = `/help/${a.slug}`;
              const current = pathname === href;
              return (
                <li key={a.slug}>
                  <Link
                    href={href}
                    aria-current={current ? "page" : undefined}
                    className={
                      current
                        ? "block rounded bg-gray-800 px-2 py-1 font-medium text-white"
                        : "block rounded px-2 py-1 text-gray-300 hover:bg-gray-800 hover:text-white"
                    }
                  >
                    {a.title}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </nav>
  );
}
