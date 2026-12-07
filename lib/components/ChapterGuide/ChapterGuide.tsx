'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import type { Campaign, CampaignChapter, CampaignGuideChapter } from '@/lib/types';
import { useIsDM } from '@/lib/hooks/useIsDM';
import { GuideSectionBlock } from './GuideSectionBlock';

interface ChapterGuideProps {
  campaignId: string;
}

type LoadStatus = 'loading' | 'redirecting' | 'error' | 'ready';

function sortChapters(chapters: CampaignChapter[]): CampaignChapter[] {
  return [...chapters].sort((a, b) => a.order - b.order);
}

function resolveInitialChapterId(
  chapters: CampaignChapter[],
  currentChapterId?: string,
): string | null {
  const match = chapters.find((ch) => ch.id === currentChapterId);
  return match?.id ?? chapters[0]?.id ?? null;
}

async function fetchGuidePayload(campaignId: string): Promise<
  | { status: 'not-found' }
  | { status: 'error' }
  | { status: 'ok'; campaign: Campaign; guideChapters: CampaignGuideChapter[] }
> {
  const encodedId = encodeURIComponent(campaignId);
  try {
    const [campaignRes, guideRes] = await Promise.all([
      fetch(`/api/campaigns/${encodedId}`), // nosemgrep
      fetch(`/api/campaigns/${encodedId}/guide`), // nosemgrep
    ]);
    if (guideRes.status === 404 || campaignRes.status === 404) {
      return { status: 'not-found' };
    }
    if (!campaignRes.ok || !guideRes.ok) {
      return { status: 'error' };
    }
    const [campaign, guideData] = (await Promise.all([
      campaignRes.json(),
      guideRes.json(),
    ])) as [Campaign, { chapters: CampaignGuideChapter[] }];
    return { status: 'ok', campaign, guideChapters: guideData.chapters };
  } catch {
    return { status: 'error' };
  }
}

export function ChapterGuide({ campaignId }: ChapterGuideProps) {
  const router = useRouter();
  const routerRef = useRef(router);
  routerRef.current = router;
  const { isDM, loading: dmLoading, error: dmError } = useIsDM(campaignId);

  const [status, setStatus] = useState<LoadStatus>('loading');
  const [errorText, setErrorText] = useState<string | null>(null);
  const [campaign, setCampaign] = useState<Campaign | null>(null);
  const [guideChapters, setGuideChapters] = useState<CampaignGuideChapter[]>([]);
  const [selectedChapterId, setSelectedChapterId] = useState<string | null>(null);
  const [updatingCurrent, setUpdatingCurrent] = useState(false);
  const [updateError, setUpdateError] = useState<string | null>(null);
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    if (!campaignId || dmLoading) return;

    if (dmError && retryCount === 0) {
      setErrorText('Failed to verify permissions. Please try again.');
      setStatus('error');
      return;
    }

    if (!dmError && !isDM) {
      setStatus('redirecting');
      routerRef.current.replace(`/campaigns/${encodeURIComponent(campaignId)}`);
      return;
    }

    let cancelled = false;
    setStatus('loading');
    setErrorText(null);

    void fetchGuidePayload(campaignId).then((result) => {
      if (cancelled) return;
      if (result.status === 'not-found') {
        setStatus('redirecting');
        routerRef.current.replace(`/campaigns/${encodeURIComponent(campaignId)}`);
        return;
      }
      if (result.status === 'error') {
        setErrorText('Failed to load chapter guide.');
        setStatus('error');
        return;
      }
      const sorted = sortChapters(result.campaign.chapters);
      setCampaign(result.campaign);
      setGuideChapters(result.guideChapters);
      setSelectedChapterId(resolveInitialChapterId(sorted, result.campaign.currentChapterId));
      setStatus('ready');
    });

    return () => {
      cancelled = true;
    };
  }, [campaignId, dmLoading, isDM, dmError, retryCount]);

  const sortedChapters = useMemo(
    () => sortChapters(campaign?.chapters ?? []),
    [campaign],
  );

  const guideByChapterId = useMemo(
    () => new Map(guideChapters.map((entry) => [entry.chapterId, entry.sections])),
    [guideChapters],
  );

  if (status === 'redirecting') return null;

  if (status === 'loading') {
    return (
      <div className="container mx-auto px-4 py-8 text-gray-400">
        Loading chapter guide…
      </div>
    );
  }

  if (status === 'error') {
    return (
      <div className="container mx-auto px-4 py-8 space-y-3">
        <p className="text-red-400 text-sm" role="alert">
          {errorText}
        </p>
        <button
          type="button"
          onClick={() => setRetryCount((n) => n + 1)}
          className="bg-blue-600 hover:bg-blue-500 text-white text-xs font-medium px-3 py-1.5 rounded"
        >
          Retry
        </button>
      </div>
    );
  }

  const currentIndex = sortedChapters.findIndex((ch) => ch.id === selectedChapterId);
  const selectedChapter = sortedChapters[currentIndex];
  if (!campaign || !selectedChapter) {
    return (
      <div className="container mx-auto px-4 py-8 text-gray-400">
        <p>Guide not available.</p>
      </div>
    );
  }

  const sections = guideByChapterId.get(selectedChapter.id) ?? [];
  const isCurrentChapter = campaign.currentChapterId === selectedChapter.id;
  const metaFields = [
    { label: 'Levels:', value: selectedChapter.levelRange },
    { label: 'Location:', value: selectedChapter.location },
  ].filter((field) => Boolean(field.value));

  const selectChapter = (chapterId: string) => {
    setUpdateError(null);
    setSelectedChapterId(chapterId);
  };

  async function handleMakeCurrentChapter() {
    setUpdatingCurrent(true);
    setUpdateError(null);
    try {
      const res = await fetch(`/api/campaigns/${encodeURIComponent(campaignId)}`, { // nosemgrep
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ currentChapterId: selectedChapter.id }),
      });
      if (!res.ok) {
        const data = (await res.json().catch(() => ({}))) as { error?: string };
        setUpdateError(data.error ?? 'Failed to update current chapter.');
        return;
      }
      setCampaign((prev) =>
        prev ? { ...prev, currentChapterId: selectedChapter.id } : prev,
      );
    } catch {
      setUpdateError('Failed to update current chapter.');
    } finally {
      setUpdatingCurrent(false);
    }
  }

  return (
    <div className="container mx-auto px-4 py-6 max-w-4xl space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3 bg-gray-800/80 border border-gray-700 rounded-lg p-3">
        <div className="flex items-center gap-2 flex-wrap">
          <button
            type="button"
            onClick={() => selectChapter(sortedChapters[currentIndex - 1].id)}
            disabled={currentIndex <= 0}
            className="bg-gray-700 hover:bg-gray-600 disabled:opacity-40 disabled:cursor-not-allowed text-white text-sm px-3 py-1.5 rounded transition-colors"
          >
            Previous chapter
          </button>

          <select
            aria-label="Chapter"
            value={selectedChapter.id}
            onChange={(e) => selectChapter(e.target.value)}
            className="bg-gray-900 border border-gray-600 text-white text-sm rounded px-3 py-1.5"
          >
            {sortedChapters.map((ch) => (
              <option key={ch.id} value={ch.id}>
                {ch.title}
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={() => selectChapter(sortedChapters[currentIndex + 1].id)}
            disabled={currentIndex >= sortedChapters.length - 1}
            className="bg-gray-700 hover:bg-gray-600 disabled:opacity-40 disabled:cursor-not-allowed text-white text-sm px-3 py-1.5 rounded transition-colors"
          >
            Next chapter
          </button>
        </div>

        <div>
          {isCurrentChapter ? (
            <span className="inline-block bg-green-800/70 text-green-200 text-xs font-semibold px-3 py-1 rounded">
              Current chapter
            </span>
          ) : (
            <button
              type="button"
              onClick={handleMakeCurrentChapter}
              disabled={updatingCurrent}
              className="bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white text-xs font-medium px-3 py-1.5 rounded transition-colors"
            >
              {updatingCurrent ? 'Updating…' : 'Make current chapter'}
            </button>
          )}
        </div>
      </div>

      {updateError && (
        <p className="text-sm text-red-400" role="alert">
          {updateError}
        </p>
      )}

      <header className="bg-gray-800/60 border border-gray-700 rounded-lg p-5 space-y-2">
        <h2 className="text-2xl font-bold text-white">{selectedChapter.title}</h2>
        {metaFields.length > 0 && (
          <div className="flex flex-wrap gap-4 text-sm text-gray-300">
            {metaFields.map((field) => (
              <span key={field.label}>
                <strong className="text-gray-400 font-medium">{field.label}</strong>{' '}
                {field.value}
              </span>
            ))}
          </div>
        )}
        {selectedChapter.description && (
          <p className="text-sm text-gray-300 leading-relaxed whitespace-pre-wrap">
            {selectedChapter.description}
          </p>
        )}
      </header>

      {sections.length === 0 ? (
        <div className="bg-gray-800/40 border border-gray-700 rounded-lg p-6 text-center text-gray-400 text-sm">
          No guide content is available for this chapter.
        </div>
      ) : (
        <div className="space-y-4">
          {sections.map((section) => (
            <GuideSectionBlock
              key={`${selectedChapter.id}-${section.id}`}
              campaignId={campaignId}
              section={section}
            />
          ))}
        </div>
      )}
    </div>
  );
}
