'use client';

import { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { ProtectedRoute } from '@/lib/components/ProtectedRoute';
import { ErrorBanner, LoadingState } from '@/lib/components/ui';
import { useToast, Toast } from '@/lib/components/Toast';
import { EmptyStateGuide } from '@/lib/components/help/EmptyStateGuide';
import {
  OnboardingChecklist,
  type OnboardingChecklistStep,
} from '@/lib/components/help/OnboardingChecklist';

// Nothing on this page proves progress (it loads no characters and `joined` only covers
// this visit), so every step is shown as an unchecked, actionable link.
const PLAYER_STEPS: OnboardingChecklistStep[] = [
  { id: 'create-character', label: 'Create or Import Character', completed: false, href: '/characters' },
  { id: 'accept-invite', label: 'Accept Invite', completed: false, href: '#pending-invitations' },
  { id: 'assign-party', label: 'Assign Character to Party', completed: false, href: '/campaigns' },
  { id: 'join-chat', label: 'Join Live Session Chat', completed: false, href: '/campaigns' },
];

interface Invitation {
  id: string;
  campaignId: string;
  campaignName: string;
  invitedBy: string;
  invitedAt: string | null;
}

function relativeTime(date: string | null): string {
  if (!date) return 'just now';
  const diff = Date.now() - new Date(date).getTime();
  const minutes = Math.floor(diff / 60000);
  if (minutes < 1) return 'just now';
  if (minutes < 60) return `${minutes} minute${minutes === 1 ? '' : 's'} ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours} hour${hours === 1 ? '' : 's'} ago`;
  const days = Math.floor(hours / 24);
  return `${days} day${days === 1 ? '' : 's'} ago`;
}

function InvitationsContent() {
  const [invitations, setInvitations] = useState<Invitation[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);
  const [respondingId, setRespondingId] = useState<string | null>(null);
  const [joined, setJoined] = useState<{ campaignId: string; campaignName: string }[]>([]);
  const { toast, showToast } = useToast();

  const fetchInvitations = useCallback(async () => {
    try {
      const res = await fetch('/api/me/invitations');
      if (!res.ok) throw new Error('Failed to load invitations');
      const data = (await res.json()) as { invitations: Invitation[] };
      setInvitations(data.invitations);
    } catch {
      setError('Failed to load invitations');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void fetchInvitations();
  }, [fetchInvitations]);

  async function handleRespond(campaignId: string, campaignName: string, action: 'accept' | 'decline') {
    setActionError(null);
    setRespondingId(campaignId);
    try {
      const res = await fetch(`/api/campaigns/${encodeURIComponent(campaignId)}/members/me`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action }),
      });
      if (!res.ok) throw new Error(`Failed to ${action} invitation`);
      setInvitations((prev) => prev.filter((inv) => inv.campaignId !== campaignId));
      if (action === 'accept') {
        setJoined((prev) => [...prev, { campaignId, campaignName }]);
        showToast(`Joined "${campaignName}"!`, 'success');
      } else {
        showToast(`Declined "${campaignName}"`, 'success');
      }
      void fetchInvitations();
    } catch {
      setActionError(`Failed to ${action} invitation`);
    } finally {
      setRespondingId(null);
    }
  }

  if (loading) return <LoadingState label="Loading invitations..." />;
  if (error) return <ErrorBanner message={error} />;

  return (
    <div className="max-w-2xl mx-auto py-8 px-4">
      <h1 id="pending-invitations" className="text-2xl font-bold text-white mb-6">Pending Invitations</h1>
      <OnboardingChecklist
        checklistId="onboarding:player-join-play"
        title="Player Join & Play Checklist"
        subtitle="Join your party and get ready to roll."
        steps={PLAYER_STEPS}
        guideTopicId="player/quickstart"
      />
      <ErrorBanner message={actionError} />
      {joined.length > 0 && (
        <ul className="space-y-2 mb-4">
          {joined.map((j) => (
            <li key={j.campaignId} className="bg-green-900 border border-green-700 rounded p-3 text-sm text-green-100">
              Joined &quot;{j.campaignName}&quot;.{' '}
              <Link href={`/campaigns/${encodeURIComponent(j.campaignId)}`} className="text-blue-300 hover:text-blue-200 underline">
                Open Campaign →
              </Link>{' '}
              to assign your character.
            </li>
          ))}
        </ul>
      )}
      {invitations.length === 0 ? (
        <EmptyStateGuide
          title="No pending invitations"
          body="When a DM invites you to a campaign, it shows up here. Accept it, then open the campaign and assign your character to the party on the Members tab."
          cta={
            <Link href="/campaigns" className="rounded bg-blue-600 px-3 py-1 text-sm text-white hover:bg-blue-700">
              Go to Campaigns
            </Link>
          }
          topicId="player/joining-campaigns-and-parties"
        />
      ) : (
        <ul className="space-y-4">
          {invitations.map((inv) => {
            const isResponding = respondingId !== null;
            return (
              <li key={inv.id} className="bg-gray-800 rounded-lg p-4 flex items-center justify-between gap-4">
                <div>
                  <p className="font-bold text-white">{inv.campaignName}</p>
                  <p className="text-sm text-gray-400">Invited by: {inv.invitedBy}</p>
                  <p className="text-sm text-gray-500">{relativeTime(inv.invitedAt)}</p>
                </div>
                <div className="flex gap-2">
                  <button
                    disabled={isResponding}
                    onClick={() => void handleRespond(inv.campaignId, inv.campaignName, 'accept')}
                    className="bg-green-600 hover:bg-green-700 disabled:bg-gray-600 text-white text-sm px-3 py-1 rounded"
                  >
                    Accept
                  </button>
                  <button
                    disabled={isResponding}
                    onClick={() => void handleRespond(inv.campaignId, inv.campaignName, 'decline')}
                    className="border border-gray-500 hover:border-red-500 disabled:border-gray-700 text-gray-300 hover:text-red-400 disabled:text-gray-600 text-sm px-3 py-1 rounded"
                  >
                    Decline
                  </button>
                </div>
              </li>
            );
          })}
        </ul>
      )}
      <Toast toast={toast} />
    </div>
  );
}

export default function InvitationsPage() {
  return (
    <ProtectedRoute>
      <InvitationsContent />
    </ProtectedRoute>
  );
}
