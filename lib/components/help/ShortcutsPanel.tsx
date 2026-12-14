import React from 'react';
import { SHORTCUT_GROUPS } from './shortcuts';

export function ShortcutsPanel() {
  return (
    <div className="space-y-4">
      {SHORTCUT_GROUPS.map((group) => (
        <section key={group.title}>
          <h3 className="mb-2 text-sm font-semibold text-gray-300">{group.title}</h3>
          <dl className="space-y-1">
            {group.entries.map((entry) => (
              <div key={entry.keys + entry.action} className="flex items-center justify-between text-sm">
                <dt className="text-gray-300">{entry.action}</dt>
                <dd>
                  <kbd className="rounded bg-gray-800 px-2 py-0.5 font-mono text-xs" style={{ fontFamily: "'IBM Plex Mono', monospace" }}>
                    {entry.keys}
                  </kbd>
                </dd>
              </div>
            ))}
          </dl>
        </section>
      ))}
    </div>
  );
}
