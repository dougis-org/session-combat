import React from 'react';
import type { HelpSearchEntry } from './helpData';

export function ArticleList({
  entries,
  onOpen,
}: {
  entries: HelpSearchEntry[];
  onOpen: (slug: string) => void;
}) {
  return (
    <ul className="space-y-1">
      {entries.map((entry) => (
        <li key={entry.slug}>
          <button
            type="button"
            onClick={() => onOpen(entry.slug)}
            className="w-full rounded px-2 py-2 text-left hover:bg-gray-800"
          >
            <span className="block text-sm font-medium text-white">{entry.title}</span>
            <span className="block text-xs text-gray-400">{entry.summary}</span>
          </button>
        </li>
      ))}
    </ul>
  );
}
