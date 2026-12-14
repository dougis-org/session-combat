jest.mock('next/link', () => ({
  __esModule: true,
  default: ({ children, href, ...props }: React.AnchorHTMLAttributes<HTMLAnchorElement>) =>
    React.createElement('a', { href, ...props }, children),
}))
jest.mock('next/navigation', () => ({
  useRouter: () => ({ replace: jest.fn(), push: jest.fn() }),
  useParams: () => ({ id: 'camp-1' }),
}))
jest.mock('@/lib/components/ProtectedRoute', () => ({
  ProtectedRoute: ({ children }: { children: React.ReactNode }) => <>{children}</>,
}))
jest.mock('@dnd-kit/core', () => {
  const original = jest.requireActual('@dnd-kit/core')
  return { ...original, DndContext: ({ children }: { children: React.ReactNode }) => <div>{children}</div> }
})
jest.mock('@dnd-kit/sortable', () => {
  const original = jest.requireActual('@dnd-kit/sortable')
  return {
    ...original,
    SortableContext: ({ children }: { children: React.ReactNode }) => <>{children}</>,
    useSortable: () => ({ attributes: {}, listeners: {}, setNodeRef: () => {}, transform: null, transition: null, isDragging: false }),
  }
})
jest.mock('@/lib/components/help/useHelpHints', () => ({
  useHelpHints: () => require('./dmTipTestUtils').hints,
}))
jest.mock('@/lib/hooks/useIsDM', () => ({ useIsDM: jest.fn() }))
jest.mock('@/lib/hooks/useActiveSessionId', () => ({ useActiveSessionId: jest.fn() }))
jest.mock('@/lib/hooks/useCampaignContext', () => ({ useCampaignContext: jest.fn() }))

import React from 'react'
import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import type { Campaign, CampaignGuideChapter } from '@/lib/types'
import { CampaignEditor } from '@/app/campaigns/CampaignEditor'
import { SessionControl } from '@/lib/components/SessionControl'
import { ChapterGuide } from '@/lib/components/ChapterGuide/ChapterGuide'
import PromptBuilderPage from '@/app/campaigns/[id]/prompts/page'
import { ImportMonstersModal } from '@/app/monsters/ImportMonstersModal'
import { DM_HELP_TIPS } from '@/lib/components/help/dmTips'
import { useIsDM } from '@/lib/hooks/useIsDM'
import { useActiveSessionId } from '@/lib/hooks/useActiveSessionId'
import { useCampaignContext } from '@/lib/hooks/useCampaignContext'
import {
  allTipTriggers,
  expectTipDeepLinks,
  getTipTrigger,
  hints,
  queryTipTrigger,
  resetHelp,
  withHelp,
} from './dmTipTestUtils'

const CAMPAIGN: Campaign = {
  id: 'camp-1',
  userId: 'u1',
  name: 'Test Campaign',
  moduleName: 'LMoP',
  chapters: [
    { id: 'ch-1', title: 'Arrival', order: 0 },
    { id: 'ch-2', title: 'The Inn', order: 1 },
  ],
  currentChapterId: 'ch-1',
  partyIds: [],
  status: 'planning',
  notes: '',
  createdAt: new Date('2026-01-01'),
  updatedAt: new Date('2026-01-01'),
}

const GUIDE: CampaignGuideChapter[] = [
  {
    chapterId: 'ch-1',
    sections: [
      { id: 's1', kind: 'dm-notes', title: 'Secret', text: 'Hidden.' },
      { id: 's2', kind: 'read-aloud', title: 'Intro', text: 'Rain falls.' },
      { id: 's3', kind: 'handout', title: 'Note', text: 'A note.' },
      { id: 's4', kind: 'read-aloud', title: 'Outro', text: 'It ends.' },
    ],
  },
  { chapterId: 'ch-2', sections: [{ id: 's5', kind: 'read-aloud', title: 'Inn', text: 'Warm.' }] },
]

function mockGuideFetch() {
  global.fetch = jest.fn((url: string) =>
    Promise.resolve({
      ok: true,
      status: 200,
      json: async () => (String(url).endsWith('/guide') ? { chapters: GUIDE } : CAMPAIGN),
    }),
  ) as unknown as typeof fetch
}

async function renderGuide() {
  mockGuideFetch()
  render(withHelp(<ChapterGuide campaignId="camp-1" />))
  await screen.findByRole('heading', { name: 'Arrival' })
}

async function renderEditor() {
  render(withHelp(<CampaignEditor campaign={CAMPAIGN} onSave={jest.fn()} onCancel={jest.fn()} isNew={false} />))
  if (!screen.queryByTestId('current-chapter-display')) {
    await userEvent.click(screen.getByRole('button', { name: /chapters/i }))
  }
}

function renderSession() {
  jest.mocked(useIsDM).mockReturnValue({ isDM: true, loading: false, error: null })
  jest.mocked(useActiveSessionId).mockReturnValue({ activeSessionId: 'sess-1', setActiveSessionId: jest.fn() } as never)
  return render(withHelp(<SessionControl campaignId="camp-1" />))
}

function renderPrompts() {
  jest.mocked(useIsDM).mockReturnValue({ isDM: true, loading: false, error: null })
  jest.mocked(useCampaignContext).mockReturnValue({
    context: { campaign: { id: 'camp-1', name: 'Test Campaign', notes: '' }, chapter: null, parties: [], allMembers: [], characters: [] },
    loading: false,
    error: null,
  } as never)
  return render(withHelp(<PromptBuilderPage />))
}

const renderImport = () =>
  render(withHelp(<ImportMonstersModal isOpen onClose={jest.fn()} onImported={jest.fn()} />))

let realFetch: typeof global.fetch
beforeEach(() => {
  realFetch = global.fetch
  resetHelp()
})
afterEach(() => {
  global.fetch = realFetch
})

describe('Campaign prep inline tips', () => {
  it('T9: Active Chapter tip opens and deep-links', async () => {
    await renderEditor()
    await expectTipDeepLinks(DM_HELP_TIPS.campaignActiveChapter)
  })

  it('T9: one Active Chapter tip regardless of chapter count', async () => {
    await renderEditor()
    expect(screen.getAllByRole('button', { name: /^Help: / })).toHaveLength(1)
  })

  it('T9: Force end tip opens and deep-links', async () => {
    global.fetch = jest.fn() as unknown as typeof fetch
    renderSession()
    await expectTipDeepLinks(DM_HELP_TIPS.sessionForceEnd)
  })

  it('T9: Push to players tip opens and deep-links', async () => {
    await renderGuide()
    await expectTipDeepLinks(DM_HELP_TIPS.guidePushToPlayers)
  })

  it('T10: exactly one Push to players tip, in the first pushable section', async () => {
    await renderGuide()
    expect(allTipTriggers()).toHaveLength(1)
    const sections = screen.getAllByTestId('guide-section')
    expect(sections).toHaveLength(4)
    const tipSectionIdx = sections.findIndex((s) => s.contains(getTipTrigger(DM_HELP_TIPS.guidePushToPlayers)))
    expect(tipSectionIdx).toBe(1)
    expect(Array.from(sections[0].querySelectorAll('button')).some((b) => /push to players/i.test(b.textContent ?? ''))).toBe(false)
  })

  it('T11: Prompt Builder tip opens and deep-links', async () => {
    renderPrompts()
    await expectTipDeepLinks(DM_HELP_TIPS.promptsWorkflow)
  })

  it('T11: Import Monsters tip opens and deep-links', async () => {
    renderImport()
    await expectTipDeepLinks(DM_HELP_TIPS.monstersJsonLairLegendary)
  })

  it('T12: no campaign prep tips when inline hints are off', async () => {
    hints.showInlineHints = false
    await renderGuide()
    expect(allTipTriggers()).toHaveLength(0)
    expect(screen.getAllByRole('button', { name: 'Push to players' }).length).toBeGreaterThan(0)
  })

  it('T12: dismissed tips stay hidden', async () => {
    hints.dismissedTips = [DM_HELP_TIPS.monstersJsonLairLegendary.tipId, DM_HELP_TIPS.promptsWorkflow.tipId]
    renderImport()
    expect(queryTipTrigger(DM_HELP_TIPS.monstersJsonLairLegendary)).not.toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Import Monster(s)' })).toBeInTheDocument()
    await waitFor(() => expect(allTipTriggers()).toHaveLength(0))
  })

  it.each([
    ['CampaignEditor', async () => { await renderEditor() }],
    ['SessionControl', async () => { global.fetch = jest.fn() as unknown as typeof fetch; renderSession() }],
    ['PromptBuilder', async () => { renderPrompts() }],
    ['ImportMonsters', async () => { renderImport() }],
  ])('T12: %s shows no tip when hints are off', async (_n, mount) => {
    hints.showInlineHints = false
    await mount()
    expect(allTipTriggers()).toHaveLength(0)
  })

  it('renders the tip popover inside the aria-modal dialog', async () => {
    renderImport()
    await userEvent.click(getTipTrigger(DM_HELP_TIPS.monstersJsonLairLegendary))
    const body = await screen.findByText(/legendaryActions and lairActions/)
    expect(body.closest('[aria-modal="true"]')).not.toBeNull()
  })
})
