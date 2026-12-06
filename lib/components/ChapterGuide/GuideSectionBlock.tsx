'use client';

import { useEffect, useRef, useState } from 'react';
import type { ChapterSection, ChapterSectionKind } from '@/lib/types';
import { postSceneMessage } from '@/lib/utils/sceneMessages';

export const DEFAULT_RESEND_COOLDOWN_MS = 2000;

type PushState = 'idle' | 'sending' | 'sent-cooldown' | 'sent-ready' | 'error';

interface GuideSectionBlockProps {
  campaignId: string;
  section: ChapterSection;
  resendCooldownMs?: number;
}

const KIND_STYLES: Record<
  ChapterSectionKind,
  { container: string; badge: string; label: string; pushable: boolean }
> = {
  'read-aloud': {
    container: 'border border-amber-800/50 border-l-4 border-l-amber-500 bg-amber-950/25',
    badge: 'bg-amber-900/60 text-amber-200',
    label: 'Read aloud',
    pushable: true,
  },
  handout: {
    container: 'border border-sky-800/50 border-l-4 border-l-sky-500 bg-sky-950/25',
    badge: 'bg-sky-900/60 text-sky-200',
    label: 'Handout',
    pushable: true,
  },
  'dm-notes': {
    container: 'border border-gray-700 bg-gray-800/70',
    badge: 'bg-gray-700 text-gray-300',
    label: 'DM only',
    pushable: false,
  },
};

function getButtonLabel(state: PushState): string {
  switch (state) {
    case 'sending':
      return 'Sending…';
    case 'sent-cooldown':
      return 'Sent ✓';
    case 'sent-ready':
      return 'Resend';
    case 'error':
      return 'Retry';
    default:
      return 'Push to players';
  }
}

export function GuideSectionBlock({
  campaignId,
  section,
  resendCooldownMs = DEFAULT_RESEND_COOLDOWN_MS,
}: GuideSectionBlockProps) {
  const [pushState, setPushState] = useState<PushState>('idle');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const cooldownTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const isMountedRef = useRef(true);

  useEffect(() => {
    isMountedRef.current = true;
    return () => {
      isMountedRef.current = false;
      if (cooldownTimerRef.current !== null) {
        clearTimeout(cooldownTimerRef.current);
        cooldownTimerRef.current = null;
      }
    };
  }, []);

  const style = KIND_STYLES[section.kind];

  async function handlePush() {
    if (pushState === 'sending' || pushState === 'sent-cooldown') return;

    setPushState('sending');
    setErrorMessage(null);

    try {
      const result = await postSceneMessage(campaignId, null, section.text);
      if (!isMountedRef.current) return;

      if ('error' in result) {
        setErrorMessage(result.error);
        setPushState('error');
        return;
      }

      setPushState('sent-cooldown');
      cooldownTimerRef.current = setTimeout(() => {
        cooldownTimerRef.current = null;
        if (isMountedRef.current) {
          setPushState('sent-ready');
        }
      }, resendCooldownMs);
    } catch {
      if (!isMountedRef.current) return;
      setErrorMessage('Failed to post scene. Please try again.');
      setPushState('error');
    }
  }

  const isDisabled = pushState === 'sending' || pushState === 'sent-cooldown';

  return (
    <section
      data-testid="guide-section"
      data-kind={section.kind}
      className={`rounded-lg p-4 space-y-2 ${style.container}`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 flex-wrap">
          <span
            className={`text-xs font-semibold uppercase tracking-wide px-2 py-0.5 rounded ${style.badge}`}
          >
            {style.label}
          </span>
          {section.title && (
            <h3 className="text-base font-semibold text-white">{section.title}</h3>
          )}
        </div>
        {style.pushable && (
          <button
            type="button"
            onClick={handlePush}
            disabled={isDisabled}
            className="text-xs font-medium bg-blue-600 hover:bg-blue-500 disabled:opacity-50 disabled:cursor-not-allowed text-white px-3 py-1.5 rounded transition-colors"
          >
            {getButtonLabel(pushState)}
          </button>
        )}
      </div>

      <p className="text-sm text-gray-200 leading-relaxed whitespace-pre-wrap">
        {section.text}
      </p>

      {errorMessage && (
        <p className="text-xs text-red-400" role="alert">
          {errorMessage}
        </p>
      )}
    </section>
  );
}
