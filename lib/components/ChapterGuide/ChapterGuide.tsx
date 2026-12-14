'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import type { Campaign, CampaignGuideChapter, ChapterSection } from '@/lib/types';
import { useIsDM } from '@/lib/hooks/useIsDM';
import { CHAPTER_SECTION_LIMITS } from '@/lib/utils/campaignGuide';
import {
  addSection,
  generateSectionId,
  moveSection,
  removeSection,
  updateSection,
} from '@/lib/utils/guideSectionEdits';
import { GuideSectionBlock, isPushableSection, type GuideSectionControls } from './GuideSectionBlock';
import { SectionEditor, type SectionDraft } from './SectionEditor';

interface ChapterGuideProps {
  campaignId: string;
}

type SaveResult = { ok: true } | { ok: false; error: string };

const SAVE_FAILED_MESSAGE = 'Failed to save chapter guide.';

type LoadStatus = 'loading' | 'redirecting' | 'error' | 'empty' | 'ready';

export function ChapterGuide({ campaignId }: ChapterGuideProps) {
  const router = useRouter();
  const routerRef = useRef(router);
  routerRef.current = router;
  const { isDM, loading: dmLoading, error: dmError } = useIsDM(campaignId);

  const [status, setStatus] = useState<LoadStatus>('loading');
  const [errorText, setErrorText] = useState('');
  const [campaign, setCampaign] = useState<Campaign | null>(null);
  const [guideMap, setGuideMap] = useState<Map<string, CampaignGuideChapter['sections']>>(new Map());
  const [selectedChapterId, setSelectedChapterId] = useState('');
  const [updatingCurrent, setUpdatingCurrent] = useState(false);
  const [updateError, setUpdateError] = useState<string | null>(null);
  const [uploadingMap, setUploadingMap] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [addingSection, setAddingSection] = useState(false);
  const [editingIds, setEditingIds] = useState<ReadonlySet<string>>(new Set());
  const addButtonRef = useRef<HTMLButtonElement | null>(null);
  const wasAddingRef = useRef(false);
  const [retryCount, setRetryCount] = useState(0);
  const mapInputRef = useRef<HTMLInputElement | null>(null);

  const handleEditingChange = useCallback((sectionId: string, editing: boolean) => {
    setEditingIds((prev) => {
      if (prev.has(sectionId) === editing) return prev;
      const next = new Set(prev);
      if (editing) next.add(sectionId);
      else next.delete(sectionId);
      return next;
    });
  }, []);

  useEffect(() => {
    if (!addingSection && wasAddingRef.current) addButtonRef.current?.focus();
    wasAddingRef.current = addingSection;
  }, [addingSection]);

  useEffect(() => {
    if (!campaignId || dmLoading) return;
    const encodedId = encodeURIComponent(campaignId);

    if (dmError) {
      if (retryCount === 0) {
        setErrorText('Failed to verify permissions. Please try again.');
        setStatus('error');
        return;
      }
    } else if (!isDM) {
      setStatus('redirecting');
      routerRef.current.replace(`/campaigns/${encodedId}`);
      return;
    }

    const controller = new AbortController();
    setStatus('loading');

    async function load() {
      try {
        const [campaignRes, guideRes] = await Promise.all([
          fetch(`/api/campaigns/${encodedId}`, { signal: controller.signal }), // nosemgrep
          fetch(`/api/campaigns/${encodedId}/guide`, { signal: controller.signal }), // nosemgrep
        ]);
        if (controller.signal.aborted) return;
        if (guideRes.status === 404 || campaignRes.status === 404) {
          setStatus('redirecting');
          routerRef.current.replace(`/campaigns/${encodedId}`);
          return;
        }
        if (!campaignRes.ok || !guideRes.ok) {
          throw new Error('load failed');
        }
        const [rawCampaign, guideData] = (await Promise.all([
          campaignRes.json(),
          guideRes.json(),
        ])) as [Campaign, { chapters: CampaignGuideChapter[] }];
        if (controller.signal.aborted) return;

        const chapters = [...rawCampaign.chapters].sort((a, b) => a.order - b.order);
        if (chapters.length === 0) {
          setStatus('empty');
          return;
        }
        const match = chapters.find((ch) => ch.id === rawCampaign.currentChapterId);

        setCampaign({ ...rawCampaign, chapters });
        setGuideMap(new Map(guideData.chapters.map((e) => [e.chapterId, e.sections])));
        setSelectedChapterId((match ?? chapters[0]).id);
        setStatus('ready');
      } catch {
        if (!controller.signal.aborted) {
          setErrorText('Failed to load chapter guide.');
          setStatus('error');
        }
      }
    }

    void load();
    return () => controller.abort();
  }, [campaignId, dmLoading, isDM, dmError, retryCount]);

  if (status !== 'ready') {
    const views: Record<Exclude<LoadStatus, 'ready'>, React.ReactNode> = {
      redirecting: null,
      loading: <div className="container mx-auto px-4 py-8 text-gray-400">Loading chapter guide…</div>,
      empty: <div className="container mx-auto px-4 py-8 text-gray-400"><p>Guide not available.</p></div>,
      error: (
        <div className="container mx-auto px-4 py-8 space-y-3">
          <p className="text-red-400 text-sm" role="alert">{errorText}</p>
          <button
            type="button"
            onClick={() => setRetryCount((n) => n + 1)}
            className="bg-blue-600 hover:bg-blue-500 text-white text-xs font-medium px-3 py-1.5 rounded"
          >
            Retry
          </button>
        </div>
      ),
    };
    return views[status];
  }

  const chapters = campaign!.chapters;
  const currentIndex = chapters.findIndex((ch) => ch.id === selectedChapterId);
  const selectedChapter = chapters[currentIndex];
  const sections = guideMap.get(selectedChapter.id) ?? [];
  const imageMapSections = sections.filter((s) => Boolean(s.imageUrl));
  const textSections = sections.filter((s) => !s.imageUrl);
  const firstPushableIndex = textSections.findIndex(isPushableSection);
  const busy = saving || uploadingMap;
  // Unsaved drafts live in per-chapter components, so block chapter switches while one is open.
  const navLocked = addingSection || editingIds.size > 0;
  const atSectionCap = sections.length >= CHAPTER_SECTION_LIMITS.maxPerChapter;
  const isCurrentChapter = campaign!.currentChapterId === selectedChapter.id;

  function selectChapter(chapterId: string) {
    setUpdateError(null);
    setUploadError(null);
    setAddingSection(false);
    setSelectedChapterId(chapterId);
  }

  /**
   * Single write path for the selected chapter: PUTs the full sections array and
   * updates local state only after a 2xx so the UI never shows unsaved content as saved.
   */
  async function saveSections(next: ChapterSection[]): Promise<SaveResult> {
    const chapterId = selectedChapter.id;
    setSaving(true);
    try {
      const res = await fetch(
        `/api/campaigns/${encodeURIComponent(campaignId)}/guide/${encodeURIComponent(chapterId)}`, // nosemgrep
        {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ sections: next }),
        },
      );
      if (!res.ok) {
        const errBody = (await res.json().catch(() => ({}))) as { error?: string };
        return { ok: false, error: errBody.error ?? SAVE_FAILED_MESSAGE };
      }
      setGuideMap((prev) => new Map(prev).set(chapterId, next));
      return { ok: true };
    } catch {
      return { ok: false, error: SAVE_FAILED_MESSAGE };
    } finally {
      setSaving(false);
    }
  }

  async function runSave(next: ChapterSection[]): Promise<string | null> {
    const result = await saveSections(next);
    return result.ok ? null : result.error;
  }

  async function handleAddSection(draft: SectionDraft): Promise<string | null> {
    const error = await runSave(
      addSection(sections, { id: generateSectionId(sections), ...draft }),
    );
    if (!error) setAddingSection(false);
    return error;
  }

  function controlsFor(section: ChapterSection, textIndex: number): GuideSectionControls {
    const isMap = Boolean(section.imageUrl);
    return {
      disabled: busy,
      onEditingChange: handleEditingChange,
      onSave: (draft) =>
        runSave(
          updateSection(
            sections,
            section.id,
            isMap ? { title: draft.title, text: draft.text } : draft,
          ),
        ),
      onDelete: () => runSave(removeSection(sections, section.id)),
      ...(isMap
        ? {}
        : {
            onMove: (direction: 'up' | 'down') =>
              runSave(moveSection(sections, section.id, direction)),
            canMoveUp: textIndex > 0,
            canMoveDown: textIndex < textSections.length - 1,
          }),
    };
  }

  async function handleMapUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    if (sections.length >= CHAPTER_SECTION_LIMITS.maxPerChapter) {
      setUploadError(`Section limit (${CHAPTER_SECTION_LIMITS.maxPerChapter}) reached for this chapter; delete a section before uploading a map.`);
      return;
    }

    setUploadingMap(true);
    setUploadError(null);
    try {
      const encodedId = encodeURIComponent(campaignId);
      const formData = new FormData();
      formData.append('file', file);

      const uploadRes = await fetch(`/api/campaigns/${encodedId}/attachments`, { // nosemgrep
        method: 'POST',
        body: formData,
      });
      const uploadBody = (await uploadRes.json().catch(() => ({}))) as {
        attachmentId?: string;
        error?: string;
      };
      if (!uploadRes.ok || !uploadBody.attachmentId) {
        setUploadError(uploadBody.error ?? 'Failed to upload map image.');
        return;
      }

      const attachmentId = uploadBody.attachmentId;
      const baseName = file.name.replace(/\.[^.]+$/, '').replace(/[-_]+/g, ' ').trim();
      const updatedSections: ChapterSection[] = [
        ...sections,
        {
          id: `uploaded-map-${attachmentId}`,
          kind: 'dm-notes',
          title: `Map: ${baseName || 'Uploaded Map'}`,
          text: `Uploaded battlemap (${file.name}). Click the map to open full size or push to players.`,
          imageUrl: `/api/campaigns/${encodedId}/attachments/${encodeURIComponent(attachmentId)}`,
        },
      ];

      const saved = await saveSections(updatedSections);
      if (!saved.ok) {
        setUploadError(saved.error);
        return;
      }
    } catch {
      setUploadError('Failed to upload map image.');
    } finally {
      setUploadingMap(false);
    }
  }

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
        const data = (await res.json()) as { error?: string };
        setUpdateError(data.error ?? 'Failed to update current chapter.');
        return;
      }
      setCampaign((prev) => ({ ...prev!, currentChapterId: selectedChapter.id }));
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
            onClick={() => selectChapter(chapters[currentIndex - 1].id)}
            disabled={navLocked || currentIndex <= 0}
            className="bg-gray-700 hover:bg-gray-600 disabled:opacity-40 disabled:cursor-not-allowed text-white text-sm px-3 py-1.5 rounded transition-colors"
          >
            Previous chapter
          </button>

          <select
            aria-label="Chapter"
            disabled={navLocked}
            value={selectedChapter.id}
            onChange={(e) => selectChapter(e.target.value)}
            className="bg-gray-900 border border-gray-600 text-white text-sm rounded px-3 py-1.5"
          >
            {chapters.map((ch) => (
              <option key={ch.id} value={ch.id}>{ch.title}</option>
            ))}
          </select>

          <button
            type="button"
            onClick={() => selectChapter(chapters[currentIndex + 1].id)}
            disabled={navLocked || currentIndex >= chapters.length - 1}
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

      {navLocked && (
        <p className="text-xs text-gray-400">Save or cancel the open editor to switch chapters.</p>
      )}

      {updateError && <p className="text-sm text-red-400" role="alert">{updateError}</p>}

      <header className="bg-gray-800/60 border border-gray-700 rounded-lg p-5 space-y-2">
        <h2 className="text-2xl font-bold text-white">{selectedChapter.title}</h2>
        {(selectedChapter.levelRange || selectedChapter.location) && (
          <div className="flex flex-wrap gap-4 text-sm text-gray-300">
            {selectedChapter.levelRange && (
              <span><strong className="text-gray-400 font-medium">Levels:</strong> {selectedChapter.levelRange}</span>
            )}
            {selectedChapter.location && (
              <span><strong className="text-gray-400 font-medium">Location:</strong> {selectedChapter.location}</span>
            )}
          </div>
        )}
        {selectedChapter.description && (
          <p className="text-sm text-gray-300 leading-relaxed whitespace-pre-wrap">{selectedChapter.description}</p>
        )}
      </header>

      <section
        aria-label="Chapter Maps"
        data-testid="chapter-maps-panel"
        className="bg-gray-800/50 border border-gray-700 rounded-lg p-4 space-y-3"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <h3 className="text-sm font-semibold uppercase tracking-wide text-gray-200">
              Chapter Maps ({imageMapSections.length})
            </h3>
          </div>
          <div>
            <input
              ref={mapInputRef}
              type="file"
              accept="image/png,image/jpeg,image/webp,image/gif"
              onChange={handleMapUpload}
              className="hidden"
              aria-label="Upload chapter map"
            />
            <button
              type="button"
              onClick={() => mapInputRef.current?.click()}
              disabled={busy}
              className="bg-emerald-700 hover:bg-emerald-600 disabled:opacity-50 text-white text-xs font-medium px-3 py-1.5 rounded transition-colors"
            >
              {uploadingMap ? 'Uploading…' : '+ Upload map'}
            </button>
          </div>
        </div>
        {uploadError && <p className="text-xs text-red-400" role="alert">{uploadError}</p>}
        {imageMapSections.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {imageMapSections.map((section) => (
              <GuideSectionBlock
                key={`${selectedChapter.id}-${section.id}`}
                campaignId={campaignId}
                section={section}
                controls={controlsFor(section, -1)}
              />
            ))}
          </div>
        ) : (
          <p className="text-xs text-gray-400">
            No image maps attached to this chapter yet. Upload a map image or attach local maps via <code className="text-gray-300">npm run attach:maps</code>.
          </p>
        )}
      </section>

      {imageMapSections.length === 0 && textSections.length === 0 && (
        <div className="bg-gray-800/40 border border-gray-700 rounded-lg p-6 text-center text-gray-400 text-sm">
          No guide content is available for this chapter.
        </div>
      )}
      {textSections.length > 0 && (
        <div className="space-y-4">
          {textSections.map((section, index) => (
            <GuideSectionBlock
              key={`${selectedChapter.id}-${section.id}`}
              campaignId={campaignId}
              section={section}
              showPushHelpTip={index === firstPushableIndex}
              controls={controlsFor(section, index)}
            />
          ))}
        </div>
      )}

      {addingSection ? (
        <SectionEditor
          key={selectedChapter.id}
          disabled={busy}
          onSave={handleAddSection}
          onCancel={() => setAddingSection(false)}
        />
      ) : (
        <div className="space-y-1">
          <button
            ref={addButtonRef}
            type="button"
            onClick={() => setAddingSection(true)}
            disabled={busy || atSectionCap}
            className="bg-emerald-700 hover:bg-emerald-600 disabled:opacity-50 disabled:cursor-not-allowed text-white text-xs font-medium px-3 py-1.5 rounded transition-colors"
          >
            Add section
          </button>
          {atSectionCap && (
            <p className="text-xs text-gray-400">
              Section limit ({CHAPTER_SECTION_LIMITS.maxPerChapter}) reached for this chapter.
            </p>
          )}
        </div>
      )}
    </div>
  );
}
