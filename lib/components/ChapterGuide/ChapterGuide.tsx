'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import type { Campaign, CampaignGuideChapter, ChapterSection } from '@/lib/types';
import { useIsDM } from '@/lib/hooks/useIsDM';
import { useConfirmDialog } from '@/lib/hooks/useConfirmDialog';
import { useUnsavedChangesGuard } from '@/lib/hooks/useUnsavedChangesGuard';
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

type SaveResult =
  | { ok: true; sections: ChapterSection[] }
  | { ok: false; aborted: true }
  | { ok: false; aborted?: false; error: string };

type PendingFocus =
  | { type: 'move'; sectionId: string; direction: 'up' | 'down' }
  | { type: 'delete'; nextSectionId: string | null };

const SAVE_FAILED_MESSAGE = 'Failed to save chapter guide.';
const ADD_DIRTY_KEY = '__add__';

type LoadStatus = 'loading' | 'redirecting' | 'error' | 'empty' | 'ready';

function findSectionElement(container: HTMLElement, sectionId: string): HTMLElement | null {
  const nodes = container.querySelectorAll<HTMLElement>('[data-section-id]');
  for (const node of nodes) {
    if (node.dataset.sectionId === sectionId) return node;
  }
  return null;
}

function findButtonByText(root: HTMLElement, label: string): HTMLButtonElement | null {
  const buttons = root.querySelectorAll<HTMLButtonElement>('button');
  for (const btn of buttons) {
    if (btn.textContent?.trim() === label) return btn;
  }
  return null;
}

export function ChapterGuide({ campaignId }: ChapterGuideProps) {
  const router = useRouter();
  const routerRef = useRef(router);
  routerRef.current = router;
  const { isDM, loading: dmLoading, error: dmError } = useIsDM(campaignId);
  const { confirm, dialog: confirmDialog } = useConfirmDialog();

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
  const [saveError, setSaveError] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState('');
  const [addingSection, setAddingSection] = useState(false);
  const [dirtyKeys, setDirtyKeys] = useState<ReadonlySet<string>>(new Set());
  const [retryCount, setRetryCount] = useState(0);

  const guideContainerRef = useRef<HTMLDivElement | null>(null);
  const addButtonRef = useRef<HTMLButtonElement | null>(null);
  const wasAddingRef = useRef(false);
  const mapInputRef = useRef<HTMLInputElement | null>(null);
  const saveAbortRef = useRef<AbortController | null>(null);
  const isMountedRef = useRef(true);
  const pendingFocusRef = useRef<PendingFocus | null>(null);

  const hasDirtyEdits = dirtyKeys.size > 0;

  const handleDirtyChange = useCallback((key: string, dirty: boolean) => {
    setDirtyKeys((prev) => {
      if (prev.has(key) === dirty) return prev;
      const next = new Set(prev);
      if (dirty) next.add(key);
      else next.delete(key);
      return next;
    });
  }, []);

  const handleAddDirtyChange = useCallback(
    (dirty: boolean) => handleDirtyChange(ADD_DIRTY_KEY, dirty),
    [handleDirtyChange],
  );

  const confirmDiscard = useCallback(
    (onDiscard: () => void) => {
      confirm({
        variant: 'danger',
        title: 'Discard unsaved changes?',
        message: "You have unsaved edits to this chapter's guide. Discard them and continue?",
        confirmLabel: 'Discard changes',
        cancelLabel: 'Keep editing',
        onConfirm: onDiscard,
      });
    },
    [confirm],
  );

  const requestCancel = useCallback(
    (isDirty: boolean, close: () => void) => {
      if (!isDirty) {
        close();
        return;
      }
      confirmDiscard(close);
    },
    [confirmDiscard],
  );

  useUnsavedChangesGuard(hasDirtyEdits, {
    onBlockedNavigation: (proceed) => confirmDiscard(proceed),
  });

  useEffect(() => {
    isMountedRef.current = true;
    return () => {
      isMountedRef.current = false;
      saveAbortRef.current?.abort();
    };
  }, []);

  useEffect(() => {
    if (!addingSection && wasAddingRef.current) addButtonRef.current?.focus();
    wasAddingRef.current = addingSection;
  }, [addingSection]);

  useEffect(() => {
    const pending = pendingFocusRef.current;
    if (!pending) return;
    pendingFocusRef.current = null;
    const container = guideContainerRef.current;
    if (!container) return;

    if (pending.type === 'move') {
      const block = findSectionElement(container, pending.sectionId);
      if (!block) return;
      const primaryLabel = pending.direction === 'up' ? 'Move up' : 'Move down';
      const fallbackLabel = pending.direction === 'up' ? 'Move down' : 'Move up';
      const primary = findButtonByText(block, primaryLabel);
      if (primary && !primary.disabled) {
        primary.focus();
        return;
      }
      const fallback = findButtonByText(block, fallbackLabel);
      if (fallback && !fallback.disabled) {
        fallback.focus();
      }
    } else if (pending.type === 'delete') {
      if (pending.nextSectionId) {
        const block = findSectionElement(container, pending.nextSectionId);
        const editBtn = block ? findButtonByText(block, 'Edit') : null;
        if (editBtn) {
          editBtn.focus();
          return;
        }
      }
      addButtonRef.current?.focus();
    }
  }, [guideMap, selectedChapterId, statusMessage]);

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
  const atSectionCap = sections.length >= CHAPTER_SECTION_LIMITS.maxPerChapter;
  const isCurrentChapter = campaign!.currentChapterId === selectedChapter.id;

  function applySelectChapter(chapterId: string) {
    setUpdateError(null);
    setUploadError(null);
    setSaveError(null);
    setStatusMessage('');
    setAddingSection(false);
    setDirtyKeys(new Set());
    setSelectedChapterId(chapterId);
  }

  function requestSelectChapter(chapterId: string) {
    if (busy || chapterId === selectedChapter.id) return;
    if (!hasDirtyEdits) {
      applySelectChapter(chapterId);
      return;
    }
    confirmDiscard(() => applySelectChapter(chapterId));
  }

  /**
   * Single write path for the selected chapter: PUTs the full sections array and
   * updates local state from the 200 response so the UI never shows unsaved content as saved.
   */
  async function saveSections(next: ChapterSection[]): Promise<SaveResult> {
    const chapterId = selectedChapter.id;
    saveAbortRef.current?.abort();
    const controller = new AbortController();
    saveAbortRef.current = controller;

    setSaving(true);
    setSaveError(null);
    setStatusMessage('');
    try {
      const res = await fetch(
        `/api/campaigns/${encodeURIComponent(campaignId)}/guide/${encodeURIComponent(chapterId)}`, // nosemgrep
        {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ sections: next }),
          signal: controller.signal,
        },
      );
      if (controller.signal.aborted || !isMountedRef.current) {
        return { ok: false, aborted: true };
      }
      if (!res.ok) {
        const errBody = (await res.json().catch(() => ({}))) as { error?: string };
        if (controller.signal.aborted || !isMountedRef.current) {
          return { ok: false, aborted: true };
        }
        return { ok: false, error: errBody.error ?? SAVE_FAILED_MESSAGE };
      }
      const data = (await res.json().catch(() => ({}))) as { sections?: ChapterSection[] };
      if (controller.signal.aborted || !isMountedRef.current) {
        return { ok: false, aborted: true };
      }
      const savedSections = Array.isArray(data.sections) ? data.sections : next;
      setGuideMap((prev) => {
        const updated = new Map(prev);
        if (savedSections.length === 0) {
          updated.delete(chapterId);
        } else {
          updated.set(chapterId, savedSections);
        }
        return updated;
      });
      return { ok: true, sections: savedSections };
    } catch (err) {
      if (
        controller.signal.aborted ||
        !isMountedRef.current ||
        (err instanceof DOMException && err.name === 'AbortError') ||
        (err instanceof Error && err.name === 'AbortError')
      ) {
        return { ok: false, aborted: true };
      }
      return { ok: false, error: SAVE_FAILED_MESSAGE };
    } finally {
      if (saveAbortRef.current === controller) {
        saveAbortRef.current = null;
        if (isMountedRef.current) {
          setSaving(false);
        }
      }
    }
  }

  async function handleAddSection(draft: SectionDraft): Promise<string | null> {
    const result = await saveSections(
      addSection(sections, { id: generateSectionId(sections), ...draft }),
    );
    if (result.ok) {
      setAddingSection(false);
      handleDirtyChange(ADD_DIRTY_KEY, false);
      setStatusMessage('Chapter guide saved');
      return null;
    }
    return result.aborted ? null : result.error;
  }

  async function handleEditSection(
    section: ChapterSection,
    draft: SectionDraft,
  ): Promise<string | null> {
    const isMap = Boolean(section.imageUrl);
    const result = await saveSections(
      updateSection(
        sections,
        section.id,
        isMap ? { title: draft.title, text: draft.text } : draft,
      ),
    );
    if (result.ok) {
      handleDirtyChange(section.id, false);
      setStatusMessage('Chapter guide saved');
      return null;
    }
    return result.aborted ? null : result.error;
  }

  async function handleMoveSection(
    section: ChapterSection,
    direction: 'up' | 'down',
  ): Promise<string | null> {
    const result = await saveSections(moveSection(sections, section.id, direction));
    if (result.ok) {
      const nextText = result.sections.filter((s) => !s.imageUrl);
      const newPosition = nextText.findIndex((s) => s.id === section.id) + 1;
      pendingFocusRef.current = { type: 'move', sectionId: section.id, direction };
      setStatusMessage(`Section moved to position ${newPosition} of ${nextText.length}`);
      return null;
    }
    return result.aborted ? null : result.error;
  }

  function handleDeleteSection(section: ChapterSection) {
    confirm({
      variant: 'danger',
      title: 'Delete section?',
      message: `Delete section${section.title ? ` "${section.title}"` : ''}? This cannot be undone.`,
      confirmLabel: 'Delete section',
      cancelLabel: 'Keep section',
      onConfirm: () => {
        const textIdx = textSections.findIndex((s) => s.id === section.id);
        const remainingText = textSections.filter((s) => s.id !== section.id);
        const nextSectionId =
          textIdx === -1
            ? null
            : remainingText[textIdx]?.id ?? remainingText[textIdx - 1]?.id ?? null;

        void saveSections(removeSection(sections, section.id)).then((result) => {
          if (result.ok) {
            pendingFocusRef.current = { type: 'delete', nextSectionId };
            setStatusMessage(`Section deleted, ${result.sections.length} remaining`);
          } else if (!result.aborted) {
            setSaveError(result.error);
          }
        });
      },
    });
  }

  function controlsFor(section: ChapterSection, textIndex: number): GuideSectionControls {
    const isMap = Boolean(section.imageUrl);
    return {
      disabled: busy,
      onDirtyChange: handleDirtyChange,
      onRequestCancel: (isDirty, close) =>
        requestCancel(isDirty, () => {
          handleDirtyChange(section.id, false);
          close();
        }),
      onSave: (draft) => handleEditSection(section, draft),
      onDelete: () => handleDeleteSection(section),
      ...(isMap
        ? {}
        : {
            onMove: (direction: 'up' | 'down') => handleMoveSection(section, direction),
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
      setUploadError(
        `Section limit (${CHAPTER_SECTION_LIMITS.maxPerChapter}) reached for this chapter; delete a section before uploading a map.`,
      );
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
      if (!saved.ok && !saved.aborted) {
        setUploadError(saved.error);
        return;
      }
    } catch {
      setUploadError('Failed to upload map image.');
    } finally {
      if (isMountedRef.current) setUploadingMap(false);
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
    <div ref={guideContainerRef} className="container mx-auto px-4 py-6 max-w-4xl space-y-6">
      <div role="status" aria-live="polite" className="sr-only">
        {statusMessage}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 bg-gray-800/80 border border-gray-700 rounded-lg p-3">
        <div className="flex items-center gap-2 flex-wrap">
          <button
            type="button"
            onClick={() => requestSelectChapter(chapters[currentIndex - 1].id)}
            disabled={busy || currentIndex <= 0}
            className="bg-gray-700 hover:bg-gray-600 disabled:opacity-40 disabled:cursor-not-allowed text-white text-sm px-3 py-1.5 rounded transition-colors"
          >
            Previous chapter
          </button>

          <select
            aria-label="Chapter"
            disabled={busy}
            value={selectedChapter.id}
            onChange={(e) => requestSelectChapter(e.target.value)}
            className="bg-gray-900 border border-gray-600 disabled:opacity-40 disabled:cursor-not-allowed text-white text-sm rounded px-3 py-1.5"
          >
            {chapters.map((ch) => (
              <option key={ch.id} value={ch.id}>{ch.title}</option>
            ))}
          </select>

          <button
            type="button"
            onClick={() => requestSelectChapter(chapters[currentIndex + 1].id)}
            disabled={busy || currentIndex >= chapters.length - 1}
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

      {updateError && <p className="text-sm text-red-400" role="alert">{updateError}</p>}
      {saveError && <p className="text-sm text-red-400" role="alert">{saveError}</p>}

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
          onDirtyChange={handleAddDirtyChange}
          onSave={handleAddSection}
          onCancel={(isDirty) =>
            requestCancel(isDirty, () => {
              handleDirtyChange(ADD_DIRTY_KEY, false);
              setAddingSection(false);
            })
          }
        />
      ) : (
        <div className="space-y-1">
          <div className="flex items-center gap-3">
            <button
              ref={addButtonRef}
              type="button"
              onClick={() => setAddingSection(true)}
              disabled={busy || atSectionCap}
              className="bg-emerald-700 hover:bg-emerald-600 disabled:opacity-50 disabled:cursor-not-allowed text-white text-xs font-medium px-3 py-1.5 rounded transition-colors"
            >
              Add section
            </button>
            <span className="text-xs text-gray-400 tabular-nums">
              {sections.length} / {CHAPTER_SECTION_LIMITS.maxPerChapter} sections
            </span>
          </div>
          {atSectionCap && (
            <p className="text-xs text-gray-400">
              Section limit ({CHAPTER_SECTION_LIMITS.maxPerChapter}) reached for this chapter.
            </p>
          )}
        </div>
      )}

      {confirmDialog}
    </div>
  );
}
