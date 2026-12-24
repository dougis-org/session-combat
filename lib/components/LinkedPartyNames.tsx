'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import type { Party } from '@/lib/types';

export function LinkedPartyNames({ campaignId, isDM }: { campaignId: string; isDM: boolean }) {
  // Keyed by campaign so another campaign's parties are never shown while loading.
  const [loaded, setLoaded] = useState<{ campaignId: string; names: string[] } | null>(null);

  useEffect(() => {
    let cancelled = false;
    fetch(`/api/campaigns/${encodeURIComponent(campaignId)}/parties`)
      .then((r) => {
        if (!r.ok) throw new Error(`Campaign parties request failed: ${r.status}`);
        return r.json();
      })
      .then((data) => {
        if (!cancelled && Array.isArray(data)) {
          setLoaded({ campaignId, names: (data as Party[]).map((p) => p.name) });
        }
      })
      .catch((error) => console.error('Failed to load campaign parties:', error));
    return () => {
      cancelled = true;
    };
  }, [campaignId]);

  // Unknown (loading or failed): make no claim about the campaign's parties.
  if (loaded?.campaignId !== campaignId) return null;
  const { names } = loaded;
  if (names.length > 0) {
    return (
      <p className="text-sm text-gray-400">
        {names.length === 1 ? 'Party' : 'Parties'}: {names.join(', ')}
      </p>
    );
  }
  if (!isDM) return null;
  return (
    <p className="text-sm text-gray-400">
      No party linked —{' '}
      <Link href="/parties" className="text-blue-400 hover:underline">
        add one in Parties
      </Link>
    </p>
  );
}
