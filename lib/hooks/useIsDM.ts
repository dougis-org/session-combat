'use client';

import React, { createContext, useContext, useState, useEffect, useRef, useMemo } from 'react';
import { useAuth } from '@/lib/hooks/useAuth';
import type { MemberRole, MemberStatus } from '@/lib/types';

interface CurrentMember {
  role: MemberRole;
  status: MemberStatus;
}

export interface DMStatus {
  isDM: boolean;
  loading: boolean;
  error: Error | null;
}

interface CampaignRoleContextValue extends DMStatus {
  campaignId: string;
}

export const CampaignRoleContext = createContext<CampaignRoleContextValue | null>(null);

function useFetchIsDM(campaignId: string, enabled: boolean): DMStatus {
  const { user, loading: authLoading } = useAuth();
  const userId = user?.userId ?? null;
  const [isDM, setIsDM] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);
  const fetchedKeyRef = useRef<string | null>(null);

  useEffect(() => {
    if (!enabled) return;

    let cancelled = false;

    // Wait for auth to settle before fetching members: avoids an initial fetch
    // with no user followed by a second fetch once the user id becomes known.
    if (authLoading) return;

    if (!userId) {
      setIsDM(false);
      setLoading(false);
      fetchedKeyRef.current = null;
      return;
    }

    // useAuth() re-checks auth on every route change, toggling authLoading even
    // when userId is unchanged — skip re-fetching membership in that case.
    const key = `${campaignId}:${userId}`;
    if (fetchedKeyRef.current === key) return;
    fetchedKeyRef.current = key;
    let settled = false;

    async function load() {
      setLoading(true);
      setError(null);
      try {
        // Use the current-member endpoint (not the full /members list) so this
        // hook doesn't duplicate CampaignChat's full-roster fetch just to learn
        // the caller's own role/status.
        const res = await fetch(`/api/campaigns/${encodeURIComponent(campaignId)}/members/me`);
        if (!res.ok) {
          if (res.status !== 404) {
            console.error(`useIsDM: /members/me returned ${res.status} for campaign ${campaignId}`);
            // Transient failure (not "not a member") — allow a retry on the next
            // auth re-check instead of getting stuck on this fetch key.
            fetchedKeyRef.current = null;
            if (!cancelled) setError(new Error(`Network error: ${res.status}`));
          }
          if (!cancelled) setIsDM(false);
          return;
        }
        const currentMember: CurrentMember = await res.json();
        if (!cancelled) {
          setIsDM(currentMember?.role === 'dm' && currentMember?.status === 'active');
        }
      } catch (err) {
        console.error(`useIsDM: failed to fetch/parse current member for campaign ${campaignId}`, err);
        // Network error or bad JSON — allow a retry on the next auth re-check.
        fetchedKeyRef.current = null;
        if (!cancelled) {
          setIsDM(false);
          setError(err instanceof Error ? err : new Error('Failed to verify DM status'));
        }
      } finally {
        settled = true;
        if (!cancelled) setLoading(false);
      }
    }

    void load();

    return () => {
      cancelled = true;
      // If the effect was cleaned up (e.g. authLoading toggled again) before the
      // fetch settled, clear the cache key so a later run with the same key can
      // retry — otherwise `loading` would be stuck true with no fetch pending.
      if (!settled && fetchedKeyRef.current === key) {
        fetchedKeyRef.current = null;
      }
    };
  }, [campaignId, userId, authLoading, enabled]);

  return { isDM, loading: authLoading || loading, error };
}

export function CampaignRoleProvider({
  campaignId,
  children,
}: {
  campaignId: string;
  children?: React.ReactNode;
}) {
  const status = useFetchIsDM(campaignId, Boolean(campaignId));
  const value = useMemo<CampaignRoleContextValue>(
    () => ({ campaignId, isDM: status.isDM, loading: status.loading, error: status.error }),
    [campaignId, status.isDM, status.loading, status.error],
  );
  return React.createElement(CampaignRoleContext.Provider, { value }, children);
}

export function useIsDM(campaignId: string): DMStatus {
  const context = useContext(CampaignRoleContext);
  const hasMatchingContext = context !== null && context.campaignId === campaignId;
  const standalone = useFetchIsDM(campaignId, !hasMatchingContext);

  if (hasMatchingContext) {
    return { isDM: context.isDM, loading: context.loading, error: context.error };
  }

  return standalone;
}
